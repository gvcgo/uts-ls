import Class from '../../../../java/lang/Class';
export default interface Kind<T> {
    type(): Class<any>;
    name(): string;
}
