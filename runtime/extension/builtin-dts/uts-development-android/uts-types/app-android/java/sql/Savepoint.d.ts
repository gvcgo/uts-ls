import Class from '../../java/lang/Class';
export default interface Savepoint {
    getSavepointId(): number;
    getSavepointName(): string;
}
