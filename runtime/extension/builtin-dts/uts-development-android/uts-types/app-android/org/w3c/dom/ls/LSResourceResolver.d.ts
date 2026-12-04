import LSInput from '../../../../org/w3c/dom/ls/LSInput';
import Class from '../../../../java/lang/Class';
export default interface LSResourceResolver {
    resolveResource(param0: string, param1: string, param2: string, param3: string, param4: string): LSInput;
}
