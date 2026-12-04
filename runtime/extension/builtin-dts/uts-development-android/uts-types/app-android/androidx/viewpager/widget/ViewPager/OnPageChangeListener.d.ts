import Class from '../../../../java/lang/Class';
export default interface OnPageChangeListener {
    onPageSelected(param0: number): void;
    onPageScrolled(param0: number, param1: number, param2: number): void;
    onPageScrollStateChanged(param0: number): void;
}
