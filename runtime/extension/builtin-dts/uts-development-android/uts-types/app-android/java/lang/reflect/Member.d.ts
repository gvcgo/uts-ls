import Class from '../../../java/lang/Class';
export default interface Member {
    static PUBLIC: number;
    static DECLARED: number;
    getDeclaringClass(): Class<any>;
    getName(): string;
    getModifiers(): number;
    isSynthetic(): boolean;
}
