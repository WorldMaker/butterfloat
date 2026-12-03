import { StampInspector } from './stamp-inspector.js'

export class FullInspector extends StampInspector {
  #xmlns: Record<string, string> = {}
  get xmlns() {
    return this.#xmlns
  }

  #defaultXmlns: string | null = null
  get defaultXmlns() {
    return this.#defaultXmlns
  }

  mapXmlns(map: Record<string, string>, defaultXmlns: string | null) {
    this.#xmlns = map
    this.#defaultXmlns = defaultXmlns
  }
}
