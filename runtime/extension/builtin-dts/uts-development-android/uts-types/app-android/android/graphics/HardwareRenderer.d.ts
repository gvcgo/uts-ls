import FrameRenderRequest from '../../android/graphics/HardwareRenderer/FrameRenderRequest';
import Surface from '../../android/view/Surface';
import Class from '../../java/lang/Class';
import RenderNode from '../../android/graphics/RenderNode';
export default class HardwareRenderer {
    public static class: Class<HardwareRenderer>;
    public static SYNC_FRAME_DROPPED: number;
    public static SYNC_CONTEXT_IS_STOPPED: number;
    public static SYNC_LOST_SURFACE_REWARD_IF_FOUND: number;
    public static SYNC_OK: number;
    public static SYNC_REDRAW_REQUESTED: number;
    public constructor();
    public destroy(): void;
    public notifyFramePending(): void;
    public isOpaque(): boolean;
    public setSurface(param0: Surface): void;
    public start(): void;
    public setContentRoot(param0: RenderNode): void;
    public stop(): void;
    public setLightSourceAlpha(param0: number, param1: number): void;
    public createRenderRequest(): FrameRenderRequest;
    public setOpaque(param0: boolean): void;
    public setName(param0: string): void;
    public setLightSourceGeometry(param0: number, param1: number, param2: number, param3: number): void;
    public clearContent(): void;
}
