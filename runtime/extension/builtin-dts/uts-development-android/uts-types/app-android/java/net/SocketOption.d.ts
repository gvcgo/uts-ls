import Class from '../../java/lang/Class';
export default interface SocketOption<T> {
    type(): Class<any>;
    name(): string;
}
