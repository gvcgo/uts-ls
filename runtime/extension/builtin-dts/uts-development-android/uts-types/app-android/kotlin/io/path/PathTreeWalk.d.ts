import Continuation from '../../../kotlin/coroutines/Continuation';
import Iterator from '../../../java/util/Iterator';
import Sequence from '../../../kotlin/sequences/Sequence';
import { PathWalkOption } from '../../../kotlin/io/path/PathWalkOption';
import Function1 from '../../../kotlin/jvm/functions/Function1';
import PathNode from '../../../kotlin/io/path/PathNode';
import { LinkOption } from '../../../java/nio/file/LinkOption';
import Object from '../../../java/lang/Object';
import DirectoryEntriesReader from '../../../kotlin/io/path/DirectoryEntriesReader';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
import SequenceScope from '../../../kotlin/sequences/SequenceScope';
export default class PathTreeWalk implements Sequence {
    public static class: Class<PathTreeWalk>;
    public constructor(param0: Path, param1: PathWalkOption[]);
    public iterator(): Iterator<any>;
}
