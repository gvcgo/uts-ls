import * as ObjectiveC from 'ObjectiveC';
import * as CoreMIDI from 'CoreMIDI';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * The 
 class defines a host’s interface to an audio unit.
 */
export class AUAudioUnit extends ObjectiveC.NSObject{
    /**
     * Synchronously initializes a new audio unit object.
     * @paramLabel componentDescription
     * @paramLabel options
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions);
    /**
     * Synchronously initializes a new audio unit object.
     * @paramLabel componentDescription
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * Asynchronously creates an audio unit instance.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel completionHandler
     */
    static instantiate(_with: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions, completionHandler: (param0: [AudioToolbox.AUAudioUnit, Error])=> void): void;
    /**
     * Asynchronously creates an audio unit instance.
     * @paramLabel with
     * @paramLabel options
     */
    static instantiate(_with: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions): AudioToolbox.AUAudioUnit;
    /**
     * The component description with which the audio unit was created.
     */
    componentDescription: AudioToolbox.AudioComponentDescription
    /**
     * The component found in the component description with which the audio unit was created.
     */
    component: Swift.OpaquePointer
    /**
     * The audio unit’s component’s name.
     */
    componentName: Swift.String
    /**
     * The audio unit’s name, derived from the component’s name.
     */
    audioUnitName: Swift.String
    /**
     * The manufacturer’s name, derived from the component’s name.
     */
    manufacturerName: Swift.String
    audioUnitShortName: Swift.String
    /**
     * The audio unit’s component’s version.
     */
    componentVersion: Swift.UInt32
    /**
     * Allocates resources required to render audio.
     */
    allocateRenderResources(): void;
    /**
     * Deallocates resources required to render audio.
     */
    deallocateRenderResources(): void;
    /**
     * Determines whether the audio unit has allocated render resources.
     */
    renderResourcesAllocated: Swift.Bool
    /**
     * Resets transitory rendering state to its initial state.
     */
    reset(): void;
    /**
     * An array containing the audio unit’s input connection points.
     */
    inputBusses: AudioToolbox.AUAudioUnitBusArray
    /**
     * An array containing the audio unit’s output connection points.
     */
    outputBusses: AudioToolbox.AUAudioUnitBusArray
    /**
     * The block that hosts use to ask the audio unit to render audio.
     */
    renderBlock: (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32])=> Swift.Int32
    /**
     * The block that hosts use to schedule parameters.
     */
    scheduleParameterBlock: (param0: [Swift.Int64, Swift.UInt32, Swift.UInt64, Swift.Float])=> void
    /**
     * Adds a block to be called on each render cycle.
     * @paramLabel byAddingRenderObserver
     */
    token(byAddingRenderObserver: (param0: [AudioToolbox.AudioUnitRenderActionFlags, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int])=> void): Swift.Int;
    /**
     * Removes an observer block previously added to the render cycle.
     * @paramLabel _
     */
    removeRenderObserver(param1: Swift.Int): void;
    /**
     * The maximum number of frames that the audio unit can render at once.
     */
    maximumFramesToRender: Swift.UInt32
    /**
     * An audio unit’s parameters, organized in a tree hierarchy.
     */
    parameterTree: AudioToolbox.AUParameterTree
    /**
     * Returns the audio unit’s most important parameters.
     * @paramLabel withCount
     */
    parametersForOverview(withCount: Swift.Int): Foundation.NSNumber[];
    /**
     * Special read-only property for KVO.
     */
    allParameterValues: Swift.Bool
    /**
     * Specifies whether an audio unit responds to MIDI events.
     */
    isMusicDeviceOrEffect: Swift.Bool
    /**
     * The number of virtual MIDI cables implemented by a music device or effect.
     */
    virtualMIDICableCount: Swift.Int
    /**
     * A block used to schedule MIDI events.
     */
    scheduleMIDIEventBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.Int, Swift.UnsafePointer<Swift.UInt8>])=> void
    scheduleMIDIEventListBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.UnsafePointer<CoreMIDI.MIDIEventList>])=> Swift.Int32
    /**
     * The names of the MIDI outputs.
     */
    midiOutputNames: Swift.String[]
    /**
     * A Boolean that indicates whether the audio unit provides a user interface, normally in the form of a view controller.
     */
    providesUserInterface: Swift.Bool
    midiOutputEventBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.Int, Swift.UnsafePointer<Swift.UInt8>])=> Swift.Int32
    midiOutputEventListBlock: (param0: [Swift.Int64, Swift.UInt8, Swift.UnsafePointer<CoreMIDI.MIDIEventList>])=> Swift.Int32
    audioUnitMIDIProtocol: CoreMIDI.MIDIProtocolID
    hostMIDIProtocol: CoreMIDI.MIDIProtocolID
    /**
     * A persistable snapshot of the audio unit’s properties and parameters, suitable for saving as a user preset.
     */
    fullState: 
    /**
     * A persistable snapshot of the audio unit’s properties and parameters, suitable for saving in a user’s document.
     */
    fullStateForDocument: 
    /**
     * A collection of presets provided by the audio unit’s developer.
     */
    factoryPresets: AudioToolbox.AUAudioUnitPreset[]
    userPresets: AudioToolbox.AUAudioUnitPreset[]
    /**
     * @paramLabel _
     */
    saveUserPreset(param1: AudioToolbox.AUAudioUnitPreset): void;
    /**
     * @paramLabel _
     */
    deleteUserPreset(param1: AudioToolbox.AUAudioUnitPreset): void;
    /**
     * @paramLabel for
     */
    presetState(_for: AudioToolbox.AUAudioUnitPreset): ;
    supportsUserPresets: Swift.Bool
    /**
     * The audio unit’s last-selected preset.
     */
    currentPreset: AudioToolbox.AUAudioUnitPreset
    /**
     * The audio unit’s processing latency, in seconds.
     */
    latency: Swift.Double
    /**
     * The audio unit’s tail time, in seconds.
     */
    tailTime: Swift.Double
    /**
     * Provides a trade-off between rendering quality and CPU load.
     */
    renderQuality: Swift.Int
    /**
     * Determines whether an effect should route input directly to output, without any processing.
     */
    shouldBypassEffect: Swift.Bool
    /**
     * Determines whether an audio unit can process in place.
     */
    canProcessInPlace: Swift.Bool
    /**
     * Communicates to an audio unit that it is rendering offline.
     */
    isRenderingOffline: Swift.Bool
    /**
     * Expresses valid combinations of input and output channels.
     */
    channelCapabilities: Foundation.NSNumber[]
    /**
     * A callback to the host for musical context information.
     */
    musicalContextBlock: (param0: [Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Int>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Int>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Bool
    /**
     * A callback to the host for transport state information.
     */
    transportStateBlock: (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AUHostTransportStateFlags>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>, Swift.UnsafeMutablePointer<Swift.Double>])=> Swift.Bool
    /**
     * Information about the host context in which the audio unit is connected, for display in the audio unit’s view.
     */
    contextName: Swift.String
    /**
     * A Boolean value that indicates whether the audio unit supports multi-dimensional polyphonic expression.
     */
    supportsMPE: Swift.Bool
    channelMap: Foundation.NSNumber[]
    /**
     * @paramLabel forCable
     * @paramLabel channel
     */
    profileState(forCable: Swift.UInt8, channel: Swift.UInt8): CoreMIDI.MIDICIProfileState;
    /**
     * @paramLabel _
     * @paramLabel cable
     * @paramLabel onChannel
     */
    enable(param1: CoreMIDI.MIDICIProfile, cable: Swift.UInt8, onChannel: Swift.UInt8): void;
    /**
     * @paramLabel _
     * @paramLabel cable
     * @paramLabel onChannel
     */
    disableProfile(param1: CoreMIDI.MIDICIProfile, cable: Swift.UInt8, onChannel: Swift.UInt8): void;
    profileChangedBlock: (param0: [Swift.UInt8, Swift.UInt8, CoreMIDI.MIDICIProfile, Swift.Bool])=> void
    /**
     * Returns an object for bidirectional communication between an audio unit and its host.
     * @paramLabel for
     */
    messageChannel(_for: Swift.String): AudioToolbox.AUMessageChannel;
    /**
     * Determines whether the I/O device can perform input.
     */
    canPerformInput: Swift.Bool
    /**
     * Determines whether the I/O device can perform output.
     */
    canPerformOutput: Swift.Bool
    /**
     * A flag enabling audio input from the unit.
     */
    isInputEnabled: Swift.Bool
    /**
     * A flag enabling audio output from the unit.
     */
    isOutputEnabled: Swift.Bool
    /**
     * The block that the output unit will call to get audio to send to the output.
     */
    outputProvider: (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32
    /**
     * The block that the output unit will call to notify when input is available.
     */
    inputHandler: (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int])=> void
    isRunning: Swift.Bool
    /**
     * Starts the audio hardware.
     */
    startHardware(): void;
    /**
     * Stops the audio hardware.
     */
    stopHardware(): void;
    /**
     * Registers an audio unit subclass.
     * @paramLabel _
     * @paramLabel as
     * @paramLabel name
     * @paramLabel version
     */
    static registerSubclass(param1: Swift.AnyObject.Type, as: AudioToolbox.AudioComponentDescription, name: Swift.String, version: Swift.UInt32): void;
    /**
     * The block which you must provide, via a getter, in order to implement rendering.
     */
    internalRenderBlock: (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>, Swift.UnsafePointer<AudioToolbox.AURenderEvent>, (param0: [Swift.UnsafeMutablePointer<AudioToolbox.AudioUnitRenderActionFlags>, Swift.UnsafePointer<CoreAudioTypes.AudioTimeStamp>, Swift.UInt32, Swift.Int, Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>])=> Swift.Int32])=> Swift.Int32
    midiOutputBufferSizeHint: Swift.Int
    /**
     * Sets the Boolean value of the 
 property.
     * @paramLabel _
     */
    setRenderResourcesAllocated(param1: Swift.Bool): void;
}