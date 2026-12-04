import Class from '../../../java/lang/Class';
import CharacterData from '../../../org/w3c/dom/CharacterData';
export default interface Text extends CharacterData {
    getWholeText(): string;
    replaceWholeText(param0: string): Text;
    isElementContentWhitespace(): boolean;
    splitText(param0: number): Text;
}
