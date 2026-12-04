import VolumeShaper from '../../android/media/VolumeShaper';
import Configuration from '../../android/media/VolumeShaper/Configuration';
import Class from '../../java/lang/Class';
export default interface VolumeAutomation {
    createVolumeShaper(param0: Configuration): VolumeShaper;
}
