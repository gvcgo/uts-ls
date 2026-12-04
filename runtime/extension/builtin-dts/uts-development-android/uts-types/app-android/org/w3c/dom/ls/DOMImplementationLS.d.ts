import LSParser from '../../../../org/w3c/dom/ls/LSParser';
import LSOutput from '../../../../org/w3c/dom/ls/LSOutput';
import LSInput from '../../../../org/w3c/dom/ls/LSInput';
import Class from '../../../../java/lang/Class';
import LSSerializer from '../../../../org/w3c/dom/ls/LSSerializer';
export default interface DOMImplementationLS {
    static MODE_ASYNCHRONOUS: number;
    static MODE_SYNCHRONOUS: number;
    createLSInput(): LSInput;
    createLSParser(param0: number, param1: string): LSParser;
    createLSOutput(): LSOutput;
    createLSSerializer(): LSSerializer;
}
