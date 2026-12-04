import EndElementListener from '../../android/sax/EndElementListener';
import StartElementListener from '../../android/sax/StartElementListener';
import TextElementListener from '../../android/sax/TextElementListener';
import ElementListener from '../../android/sax/ElementListener';
import EndTextElementListener from '../../android/sax/EndTextElementListener';
import Class from '../../java/lang/Class';
export default class Element {
    public static class: Class<Element>;
    public constructor();
    public setElementListener(param0: ElementListener): void;
    public setEndElementListener(param0: EndElementListener): void;
    public setEndTextElementListener(param0: EndTextElementListener): void;
    public toString(): string;
    public getChild(param0: string): Element;
    public getChild(param0: string, param1: string): Element;
    public setStartElementListener(param0: StartElementListener): void;
    public setTextElementListener(param0: TextElementListener): void;
    public requireChild(param0: string): Element;
    public requireChild(param0: string, param1: string): Element;
}
