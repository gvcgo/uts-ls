import Class from '../../../../java/lang/Class';
export default interface ActionBarVisibilityCallback {
    hideForSystem(): void;
    enableContentAnimations(param0: boolean): void;
    onWindowVisibilityChanged(param0: number): void;
    showForSystem(): void;
    onContentScrollStopped(): void;
    onContentScrollStarted(): void;
}
