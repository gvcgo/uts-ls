import Class from '../../../../../../../java/lang/Class';
import ConcurrentLinkedQueue from '../../../../../../../java/util/concurrent/ConcurrentLinkedQueue';
export default class TemplateCache {
    public static class: Class<TemplateCache>;
    public cells: ConcurrentLinkedQueue<any>;
    public isLoadIng: boolean;
    public constructor();
}
