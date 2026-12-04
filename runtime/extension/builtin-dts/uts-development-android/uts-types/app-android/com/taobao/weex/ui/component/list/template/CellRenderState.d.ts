import Map from '../../../../../../../java/util/Map';
import Class from '../../../../../../../java/lang/Class';
export default class CellRenderState {
    public static class: Class<CellRenderState>;
    public itemId: number;
    public hasPositionChange: boolean;
    public hasVirtualCompoentUpdate: boolean;
    public position: number;
    public hasDataUpdate: boolean;
    public constructor();
    public getVirtualComponentIds(): Map<any, any>;
    public getVirtualComponentDatas(): Map<any, any>;
    public resetDirty(): void;
    public hasVirtualComponents(): boolean;
    public isHasDataUpdate(): boolean;
    public getOnceComponentStates(): Map<any, any>;
    public isDirty(): boolean;
}
