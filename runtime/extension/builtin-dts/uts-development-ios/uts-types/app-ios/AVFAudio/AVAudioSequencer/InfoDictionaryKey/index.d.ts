import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSequencer{
    /**
     * Constants that defines metadata keys for a sequencer.
     */
    export class InfoDictionaryKey{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A key that represents the album.
         */
        static album: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the approximate duration.
         */
        static approximateDurationInSeconds: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the artist.
         */
        static artist: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the channel layout.
         */
        static channelLayout: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the comments.
         */
        static comments: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the composer.
         */
        static composer: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the copyright statement.
         */
        static copyright: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the encoding application.
         */
        static encodingApplication: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the genre.
         */
        static genre: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the international standard recording code.
         */
        static ISRC: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the key signature.
         */
        static keySignature: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the lyricist.
         */
        static lyricist: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the nominal bit rate.
         */
        static nominalBitRate: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the date of the recording.
         */
        static recordedDate: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the bit depth of the source.
         */
        static sourceBitDepth: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the encoder the source uses.
         */
        static sourceEncoder: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the subtitle.
         */
        static subTitle: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the tempo.
         */
        static tempo: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the time signature.
         */
        static timeSignature: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the title.
         */
        static title: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the track number.
         */
        static trackNumber: AVFAudio.AVAudioSequencer.InfoDictionaryKey
        /**
         * A key that represents the year.
         */
        static year: AVFAudio.AVAudioSequencer.InfoDictionaryKey
    }
}