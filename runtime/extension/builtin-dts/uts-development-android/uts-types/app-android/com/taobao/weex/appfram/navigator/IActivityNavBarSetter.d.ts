import Class from '../../../../../java/lang/Class';
export default interface IActivityNavBarSetter {
    pop(param0: string): boolean;
    setNavBarTitle(param0: string): boolean;
    clearNavBarLeftItem(param0: string): boolean;
    push(param0: string): boolean;
    setNavBarLeftItem(param0: string): boolean;
    clearNavBarRightItem(param0: string): boolean;
    setNavBarRightItem(param0: string): boolean;
    setNavBarMoreItem(param0: string): boolean;
    clearNavBarMoreItem(param0: string): boolean;
}
