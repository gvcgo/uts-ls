import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMFormatDescription{
    /**
     * A type that describes format description media subtypes.
     */
    export class MediaSubType{
        rawValue: Swift.UInt32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static linearPCM: CoreMedia.CMFormatDescription.MediaSubType
        static ac3: CoreMedia.CMFormatDescription.MediaSubType
        static iec60958AC3: CoreMedia.CMFormatDescription.MediaSubType
        static appleIMA4: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4CELP: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4HVXC: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4TwinVQ: CoreMedia.CMFormatDescription.MediaSubType
        static mace3: CoreMedia.CMFormatDescription.MediaSubType
        static mace6: CoreMedia.CMFormatDescription.MediaSubType
        static uLaw: CoreMedia.CMFormatDescription.MediaSubType
        static aLaw: CoreMedia.CMFormatDescription.MediaSubType
        static qDesign: CoreMedia.CMFormatDescription.MediaSubType
        static qDesign2: CoreMedia.CMFormatDescription.MediaSubType
        static qualcomm: CoreMedia.CMFormatDescription.MediaSubType
        static mpegLayer1: CoreMedia.CMFormatDescription.MediaSubType
        static mpegLayer2: CoreMedia.CMFormatDescription.MediaSubType
        static mpegLayer3: CoreMedia.CMFormatDescription.MediaSubType
        static timeCode: CoreMedia.CMFormatDescription.MediaSubType
        static midiStream: CoreMedia.CMFormatDescription.MediaSubType
        static parameterValueStream: CoreMedia.CMFormatDescription.MediaSubType
        static appleLossless: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_HE: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_LD: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_ELD: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_ELD_SBR: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_ELD_V2: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_HE_V2: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4AAC_Spatial: CoreMedia.CMFormatDescription.MediaSubType
        static mpegD_USAC: CoreMedia.CMFormatDescription.MediaSubType
        static amr: CoreMedia.CMFormatDescription.MediaSubType
        static amr_WB: CoreMedia.CMFormatDescription.MediaSubType
        static audible: CoreMedia.CMFormatDescription.MediaSubType
        static iLBC: CoreMedia.CMFormatDescription.MediaSubType
        static dviIntelIMA: CoreMedia.CMFormatDescription.MediaSubType
        static microsoftGSM: CoreMedia.CMFormatDescription.MediaSubType
        static aes3: CoreMedia.CMFormatDescription.MediaSubType
        static enhancedAC3: CoreMedia.CMFormatDescription.MediaSubType
        static flac: CoreMedia.CMFormatDescription.MediaSubType
        static opus: CoreMedia.CMFormatDescription.MediaSubType
        static aacLCProtected: CoreMedia.CMFormatDescription.MediaSubType
        static aacAudibleProtected: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_32ARGB: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_32BGRA: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_24RGB: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_16BE555: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_16BE565: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_16LE555: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_16LE565: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_16LE5551: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_422YpCbCr8: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_422YpCbCr8_yuvs: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_444YpCbCr8: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_4444YpCbCrA8: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_422YpCbCr16: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_422YpCbCr10: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_444YpCbCr10: CoreMedia.CMFormatDescription.MediaSubType
        static pixelFormat_8IndexedGray_WhiteIsZero: CoreMedia.CMFormatDescription.MediaSubType
        static animation: CoreMedia.CMFormatDescription.MediaSubType
        static cinepak: CoreMedia.CMFormatDescription.MediaSubType
        static jpeg: CoreMedia.CMFormatDescription.MediaSubType
        static jpeg_OpenDML: CoreMedia.CMFormatDescription.MediaSubType
        static sorensonVideo: CoreMedia.CMFormatDescription.MediaSubType
        static sorensonVideo3: CoreMedia.CMFormatDescription.MediaSubType
        static h263: CoreMedia.CMFormatDescription.MediaSubType
        static h264: CoreMedia.CMFormatDescription.MediaSubType
        static hevc: CoreMedia.CMFormatDescription.MediaSubType
        static hevcWithAlpha: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg4Video: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg2Video: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg1Video: CoreMedia.CMFormatDescription.MediaSubType
        static dvcNTSC: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPAL: CoreMedia.CMFormatDescription.MediaSubType
        static dvcProPAL: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPro50NTSC: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPro50PAL: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD720p60: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD720p50: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD1080i60: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD1080i50: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD1080p30: CoreMedia.CMFormatDescription.MediaSubType
        static dvcPROHD1080p25: CoreMedia.CMFormatDescription.MediaSubType
        static proRes4444XQ: CoreMedia.CMFormatDescription.MediaSubType
        static proRes4444: CoreMedia.CMFormatDescription.MediaSubType
        static proRes422HQ: CoreMedia.CMFormatDescription.MediaSubType
        static proRes422: CoreMedia.CMFormatDescription.MediaSubType
        static proRes422LT: CoreMedia.CMFormatDescription.MediaSubType
        static proRes422Proxy: CoreMedia.CMFormatDescription.MediaSubType
        static proResRAW: CoreMedia.CMFormatDescription.MediaSubType
        static proResRAWHQ: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg1System: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg2Transport: CoreMedia.CMFormatDescription.MediaSubType
        static mpeg2Program: CoreMedia.CMFormatDescription.MediaSubType
        static dv: CoreMedia.CMFormatDescription.MediaSubType
        static cea608: CoreMedia.CMFormatDescription.MediaSubType
        static cea708: CoreMedia.CMFormatDescription.MediaSubType
        static atsc: CoreMedia.CMFormatDescription.MediaSubType
        static qt: CoreMedia.CMFormatDescription.MediaSubType
        static mobile3GPP: CoreMedia.CMFormatDescription.MediaSubType
        static webVTT: CoreMedia.CMFormatDescription.MediaSubType
        static timeCode32: CoreMedia.CMFormatDescription.MediaSubType
        static timeCode64: CoreMedia.CMFormatDescription.MediaSubType
        static counter32: CoreMedia.CMFormatDescription.MediaSubType
        static counter64: CoreMedia.CMFormatDescription.MediaSubType
        static icy: CoreMedia.CMFormatDescription.MediaSubType
        static id3: CoreMedia.CMFormatDescription.MediaSubType
        static boxed: CoreMedia.CMFormatDescription.MediaSubType
        static emsg: CoreMedia.CMFormatDescription.MediaSubType
    }
}