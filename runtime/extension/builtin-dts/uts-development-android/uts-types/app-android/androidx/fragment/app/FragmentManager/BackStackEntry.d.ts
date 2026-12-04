import CharSequence from '../../../../java/lang/CharSequence';
import Class from '../../../../java/lang/Class';
export default interface BackStackEntry {
    getBreadCrumbTitle(): CharSequence;
    getId(): number;
    getName(): string;
    getBreadCrumbShortTitleRes(): number;
    getBreadCrumbTitleRes(): number;
    getBreadCrumbShortTitle(): CharSequence;
}
