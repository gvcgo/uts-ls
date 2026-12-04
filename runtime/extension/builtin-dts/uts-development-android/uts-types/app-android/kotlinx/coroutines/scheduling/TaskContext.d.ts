import Class from '../../../java/lang/Class';
export default interface TaskContext {
    getTaskMode(): number;
    afterTask(): void;
}
