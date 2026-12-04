import Class from '../../../../../java/lang/Class';
export default interface AutoTypeCheckHandler {
    handler(param0: string, param1: Class<any>, param2: number): Class<any>;
}
