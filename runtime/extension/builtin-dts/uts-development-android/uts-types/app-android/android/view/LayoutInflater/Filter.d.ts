import Class from '../../../java/lang/Class';
export default interface Filter {
    onLoadClass(param0: Class<any>): boolean;
}
