import Class from '../../../java/lang/Class';
export default interface SQLiteTransactionListener {
    onRollback(): void;
    onCommit(): void;
    onBegin(): void;
}
