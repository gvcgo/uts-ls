import * as CreateMLComponents from 'CreateMLComponents';

export class OptionalUnwrapper<Element>{
    constructor<Element>();
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Element>(to: Element, eventHandler: (param0: (CreateMLComponents.Event))=> void): Element;
}