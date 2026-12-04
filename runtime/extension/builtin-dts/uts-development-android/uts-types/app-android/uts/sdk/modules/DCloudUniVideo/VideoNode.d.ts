import Class from '../../../../java/lang/Class';
import Number from '../../../../java/lang/Number';
export default class VideoNode extends io.dcloud.uniapp.dom.node.DomNode {
    public static class: Class<VideoNode>;
    public constructor(param0: io.dcloud.uniapp.interfaces.INodeData, param1: io.dcloud.uniapp.dom.node.PageNode);
    public exitFullScreen(): void;
    public sendDanmu(param0: io.dcloud.uts.UTSJSONObject): void;
    public pause(): void;
    public play(): void;
    public requestFullScreen(param0: Number): void;
    public stop(): void;
    public playbackRate(param0: string): void;
    public hide(): void;
    public close(): void;
    public seek(param0: Number): void;
    public show(): void;
}
