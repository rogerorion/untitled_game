import { Asset, assetManager, AssetManager, Prefab, resources, Texture2D, SpriteFrame, Rect, Size } from 'cc';
type AssetType<T extends Asset> = new (...args: any[]) => T;
const pending = new Map<string, Promise<Asset>>();
let opening: Promise<AssetManager.Bundle> | undefined;

// The engine caches the bundle. Only share the request while it is opening.
async function prefabBundle() {
    const bundle = assetManager.getBundle('prefabs');
    if (bundle)
        return bundle;
    if (opening)
        return opening;
    opening = new Promise<AssetManager.Bundle>((resolve, reject) => {
        assetManager.loadBundle('prefabs', (err, bundle) => err ? reject(err) : resolve(bundle));
    });
    try {
        return await opening;
    }
    finally {
        opening = undefined;
    }
}

// Each owner holds one reference per path. In-flight requests can outlive a page.
export class JourneyAssets {
    private held = new Map<string, Asset>();
    private frames = new Map<string, SpriteFrame>();
    closed = false;
    load<T extends Asset>(path: string, type: AssetType<T>): Promise<T> {
        return this.acquire(path, () => new Promise<T>((resolve, reject) => {
            resources.load(path, type, (err, item) => err ? reject(err) : resolve(item));
        }));
    }

    // Relative to assets/Prefabs, without the .prefab extension.
    prefab(path: string): Promise<Prefab> {
        return this.acquire('prefabs:' + path, async () => {
            const bundle = await prefabBundle();
            return new Promise<Prefab>((resolve, reject) => {
                bundle.load(path, Prefab, (err, item) => err ? reject(err) : resolve(item));
            });
        });
    }

    private async acquire<T extends Asset>(path: string, fetch: () => Promise<T>): Promise<T> {
        if (this.closed)
            throw Error('Closed resource scope');
        const cached = this.held.get(path);
        if (cached)
            return cached as T;
        let request = pending.get(path);
        if (!request) {
            request = fetch().catch(err => { throw Error(path + ' ' + err.message); });
            pending.set(path, request);
        }
        try {
            const item = await request;
            if (!this.held.has(path)) {
                item.addRef();
                if (this.closed) {
                    item.decRef();
                    throw Error('Cancelled ' + path);
                }
                this.held.set(path, item);
            }
            return item as T;
        }
        finally {
            if (pending.get(path) === request)
                pending.delete(path);
        }
    }

    async sheet(path: string) {
        const tex = await this.load(path + '/texture', Texture2D);
        tex.setFilters(Texture2D.Filter.NEAREST, Texture2D.Filter.NEAREST);
    }

    frame(path: string, x = 0, y = 0, w?: number, h?: number) {
        const id = [path, x, y, w, h].join(':');
        const existing = this.frames.get(id);
        if (existing)
            return existing;
        const texture = this.held.get(path + '/texture') as Texture2D;
        if (!texture)
            throw Error('Unloaded sheet ' + path);
        w = w ?? texture.width;
        h = h ?? texture.height;
        const frame = new SpriteFrame();
        frame.reset({ texture, rect: new Rect(x, y, w, h), originalSize: new Size(w, h) });
        frame.packable = false;
        this.frames.set(id, frame);
        return frame;
    }

    close() {
        if (this.closed)
            return;
        this.closed = true;
        this.frames.forEach(f => f.destroy());
        this.frames.clear();
        this.held.forEach(a => a.decRef());
        this.held.clear();
    }
}
