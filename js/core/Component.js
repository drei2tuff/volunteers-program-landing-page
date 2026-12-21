export class Component {
  constructor(root) {
    this.root = root;
    this._listeners = [];
  }

  _on(target, type, handler, options = {}) {
    target.addEventListener(type, handler, options);
    this._listeners.push({ target, type, handler, options });
  }

  mount() {
    // subclasses override
  }

  unmount() {
    for (const { target, type, handler, options } of this._listeners) {
      target.removeEventListener(type, handler, options);
    }
    this._listeners = [];
  }

  destroy() {
    this.unmount();
  }
}
