import Class from '../../java/lang/Class';
export default interface HeterogeneousExpandableList {
    getGroupType(param0: number): number;
    getChildTypeCount(): number;
    getGroupTypeCount(): number;
    getChildType(param0: number, param1: number): number;
}
