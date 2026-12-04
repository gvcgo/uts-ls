import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface SectionIndexer {
    getSectionForPosition(param0: number): number;
    getPositionForSection(param0: number): number;
    getSections(): Object[];
}
