import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBuffer3f(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBuffer3i(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBufferData(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeRawPointer, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBufferf(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBufferfv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBufferi(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alBufferiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alDeleteBuffers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alDeleteSources(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function alDisable(param1: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function alDistanceModel(param1: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function alDopplerFactor(param1: Swift.Float): void;
/**
 * @paramLabel _
 */
export function alDopplerVelocity(param1: Swift.Float): void;
/**
 * @paramLabel _
 */
export function alEnable(param1: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGenBuffers(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGenSources(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetBoolean(param1: Swift.Int32): Swift.Int8;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBooleanv(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBuffer3f(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBuffer3i(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBufferf(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBufferfv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBufferi(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetBufferiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetDouble(param1: Swift.Int32): Swift.Double;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetDoublev(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetEnumValue(param1: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int32;
export function alGetError(): Swift.Int32;
/**
 * @paramLabel _
 */
export function alGetFloat(param1: Swift.Int32): Swift.Float;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetFloatv(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetInteger(param1: Swift.Int32): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetIntegerv(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListener3f(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListener3i(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListenerf(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListenerfv(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListeneri(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alGetListeneriv(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetProcAddress(param1: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSource3f(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSource3i(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSourcef(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSourcefv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSourcei(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alGetSourceiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function alGetString(param1: Swift.Int32): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 */
export function alIsBuffer(param1: Swift.UInt32): Swift.Int8;
/**
 * @paramLabel _
 */
export function alIsEnabled(param1: Swift.Int32): Swift.Int8;
/**
 * @paramLabel _
 */
export function alIsExtensionPresent(param1: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int8;
/**
 * @paramLabel _
 */
export function alIsSource(param1: Swift.UInt32): Swift.Int8;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alListener3f(param1: Swift.Int32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alListener3i(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alListenerf(param1: Swift.Int32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alListenerfv(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alListeneri(param1: Swift.Int32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alListeneriv(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSource3f(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSource3i(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function alSourcePause(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alSourcePausev(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function alSourcePlay(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alSourcePlayv(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourceQueueBuffers(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function alSourceRewind(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alSourceRewindv(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function alSourceStop(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alSourceStopv(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourceUnqueueBuffers(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourcef(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourcefv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourcei(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alSourceiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function alSpeedOfSound(param1: Swift.Float): void;
/**
 * @paramLabel _
 */
export function alcCaptureCloseDevice(param1: Swift.OpaquePointer): Swift.Int8;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alcCaptureOpenDevice(param1: Swift.UnsafePointer<Swift.UnsafePointer>, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.Int32): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alcCaptureSamples(param1: Swift.OpaquePointer, param2: Swift.UnsafeMutableRawPointer, param3: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function alcCaptureStart(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function alcCaptureStop(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function alcCloseDevice(param1: Swift.OpaquePointer): Swift.Int8;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alcCreateContext(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function alcDestroyContext(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function alcGetContextsDevice(param1: Swift.OpaquePointer): Swift.OpaquePointer;
export function alcGetCurrentContext(): Swift.OpaquePointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alcGetEnumValue(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int32;
/**
 * @paramLabel _
 */
export function alcGetError(param1: Swift.OpaquePointer): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function alcGetIntegerv(param1: Swift.OpaquePointer, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alcGetProcAddress(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alcGetString(param1: Swift.OpaquePointer, param2: Swift.Int32): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function alcIsExtensionPresent(param1: Swift.OpaquePointer, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int8;
/**
 * @paramLabel _
 */
export function alcMakeContextCurrent(param1: Swift.OpaquePointer): Swift.Int8;
/**
 * @paramLabel _
 */
export function alcOpenDevice(param1: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.OpaquePointer;
/**
 * @paramLabel _
 */
export function alcProcessContext(param1: Swift.OpaquePointer): void;
/**
 * @paramLabel _
 */
export function alcSuspendContext(param1: Swift.OpaquePointer): void;
export var ALC_ALL_ATTRIBUTES: Swift.Int32
export var ALC_ALL_DEVICES_SPECIFIER: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_Cathedral: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_LargeChamber: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_LargeHall: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_LargeHall2: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_LargeRoom: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_LargeRoom2: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_MediumChamber: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_MediumHall: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_MediumHall2: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_MediumHall3: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_MediumRoom: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_Plate: Swift.Int32
export var ALC_ASA_REVERB_ROOM_TYPE_SmallRoom: Swift.Int32
export var ALC_ATTRIBUTES_SIZE: Swift.Int32
export var ALC_CAPTURE_DEFAULT_DEVICE_SPECIFIER: Swift.Int32
export var ALC_CAPTURE_DEVICE_SPECIFIER: Swift.Int32
export var ALC_CAPTURE_SAMPLES: Swift.Int32
export var ALC_DEFAULT_ALL_DEVICES_SPECIFIER: Swift.Int32
export var ALC_DEFAULT_DEVICE_SPECIFIER: Swift.Int32
export var ALC_DEVICE_SPECIFIER: Swift.Int32
export var ALC_EXTENSIONS: Swift.Int32
export var ALC_FALSE: Swift.Int32
export var ALC_FREQUENCY: Swift.Int32
export var ALC_INVALID: Swift.Int32
export var ALC_INVALID_CONTEXT: Swift.Int32
export var ALC_INVALID_DEVICE: Swift.Int32
export var ALC_INVALID_ENUM: Swift.Int32
export var ALC_INVALID_VALUE: Swift.Int32
export var ALC_MAJOR_VERSION: Swift.Int32
export var ALC_MINOR_VERSION: Swift.Int32
export var ALC_MONO_SOURCES: Swift.Int32
export var ALC_NO_ERROR: Swift.Int32
export var ALC_OUT_OF_MEMORY: Swift.Int32
export var ALC_REFRESH: Swift.Int32
export var ALC_STEREO_SOURCES: Swift.Int32
export var ALC_SYNC: Swift.Int32
export var ALC_TRUE: Swift.Int32
export var ALC_VERSION_0_1: Swift.Int32
export var AL_BITS: Swift.Int32
export var AL_BUFFER: Swift.Int32
export var AL_BUFFERS_PROCESSED: Swift.Int32
export var AL_BUFFERS_QUEUED: Swift.Int32
export var AL_BYTE_OFFSET: Swift.Int32
export var AL_CHANNELS: Swift.Int32
export var AL_CONE_INNER_ANGLE: Swift.Int32
export var AL_CONE_OUTER_ANGLE: Swift.Int32
export var AL_CONE_OUTER_GAIN: Swift.Int32
export var AL_DIRECTION: Swift.Int32
export var AL_DISTANCE_MODEL: Swift.Int32
export var AL_DOPPLER_FACTOR: Swift.Int32
export var AL_DOPPLER_VELOCITY: Swift.Int32
export var AL_EXPONENT_DISTANCE: Swift.Int32
export var AL_EXPONENT_DISTANCE_CLAMPED: Swift.Int32
export var AL_EXTENSIONS: Swift.Int32
export var AL_FALSE: Swift.Int32
export var AL_FORMAT_MONO16: Swift.Int32
export var AL_FORMAT_MONO8: Swift.Int32
export var AL_FORMAT_STEREO16: Swift.Int32
export var AL_FORMAT_STEREO8: Swift.Int32
export var AL_FREQUENCY: Swift.Int32
export var AL_GAIN: Swift.Int32
export var AL_ILLEGAL_COMMAND: Swift.Int32
export var AL_ILLEGAL_ENUM: Swift.Int32
export var AL_INITIAL: Swift.Int32
export var AL_INVALID: Swift.Int32
export var AL_INVALID_ENUM: Swift.Int32
export var AL_INVALID_NAME: Swift.Int32
export var AL_INVALID_OPERATION: Swift.Int32
export var AL_INVALID_VALUE: Swift.Int32
export var AL_INVERSE_DISTANCE: Swift.Int32
export var AL_INVERSE_DISTANCE_CLAMPED: Swift.Int32
export var AL_LINEAR_DISTANCE: Swift.Int32
export var AL_LINEAR_DISTANCE_CLAMPED: Swift.Int32
export var AL_LOOPING: Swift.Int32
export var AL_MAX_DISTANCE: Swift.Int32
export var AL_MAX_GAIN: Swift.Int32
export var AL_MIN_GAIN: Swift.Int32
export var AL_NONE: Swift.Int32
export var AL_NO_ERROR: Swift.Int32
export var AL_ORIENTATION: Swift.Int32
export var AL_OUT_OF_MEMORY: Swift.Int32
export var AL_PAUSED: Swift.Int32
export var AL_PENDING: Swift.Int32
export var AL_PITCH: Swift.Int32
export var AL_PLAYING: Swift.Int32
export var AL_POSITION: Swift.Int32
export var AL_PROCESSED: Swift.Int32
export var AL_QUEUE_HAS_LOOPED: Swift.Int32
export var AL_REFERENCE_DISTANCE: Swift.Int32
export var AL_RENDERER: Swift.Int32
export var AL_ROLLOFF_FACTOR: Swift.Int32
export var AL_SAMPLE_OFFSET: Swift.Int32
export var AL_SEC_OFFSET: Swift.Int32
export var AL_SIZE: Swift.Int32
export var AL_SOURCE_RELATIVE: Swift.Int32
export var AL_SOURCE_STATE: Swift.Int32
export var AL_SOURCE_TYPE: Swift.Int32
export var AL_SPEED_OF_SOUND: Swift.Int32
export var AL_STATIC: Swift.Int32
export var AL_STOPPED: Swift.Int32
export var AL_STREAMING: Swift.Int32
export var AL_TRUE: Swift.Int32
export var AL_UNDETERMINED: Swift.Int32
export var AL_UNUSED: Swift.Int32
export var AL_VELOCITY: Swift.Int32
export var AL_VENDOR: Swift.Int32
export var AL_VERSION: Swift.Int32