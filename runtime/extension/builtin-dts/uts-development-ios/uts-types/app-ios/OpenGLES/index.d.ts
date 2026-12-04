export * from "./EAGLSharegroup"
export * from "./EAGLRenderingAPI"
export * from "./EAGLDrawable"
export * from "./EAGLContext"

import * as OpenGLES from 'OpenGLES';
import * as Swift from 'Swift';

/**
 * @paramLabel _
 * @paramLabel _
 */
export function EAGLGetVersion(param1: Swift.UnsafeMutablePointer<Swift.UInt32>, param2: Swift.UnsafeMutablePointer<Swift.UInt32>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glActiveShaderProgramEXT(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glActiveTexture(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glAlphaFunc(param1: Swift.UInt32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glAlphaFuncx(param1: Swift.UInt32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glAttachShader(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBeginQuery(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBeginQueryEXT(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glBeginTransformFeedback(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBindAttribLocation(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindBuffer(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBindBufferBase(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBindBufferRange(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.Int, param5: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindFramebuffer(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindFramebufferOES(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glBindProgramPipelineEXT(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindRenderbuffer(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindRenderbufferOES(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindSampler(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindTexture(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBindTransformFeedback(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glBindVertexArray(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glBindVertexArrayOES(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendColor(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 */
export function glBlendEquation(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glBlendEquationOES(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendEquationSeparate(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendEquationSeparateOES(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendFunc(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendFuncSeparate(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBlendFuncSeparateOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBlitFramebuffer(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.UInt32, param10: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBufferData(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.UnsafeRawPointer, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glBufferSubData(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function glCheckFramebufferStatus(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function glCheckFramebufferStatusOES(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 */
export function glClear(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearBufferfi(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearBufferfv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearBufferiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearBufferuiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearColor(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClearColorx(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glClearDepthf(param1: Swift.Float): void;
/**
 * @paramLabel _
 */
export function glClearDepthx(param1: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glClearStencil(param1: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glClientActiveTexture(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClientWaitSync(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.UInt64): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glClientWaitSyncAPPLE(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.UInt64): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glClipPlanef(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glClipPlanex(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glColor4f(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glColor4ub(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glColor4x(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glColorMask(param1: Swift.UInt8, param2: Swift.UInt8, param3: Swift.UInt8, param4: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glColorPointer(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function glCompileShader(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCompressedTexImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCompressedTexImage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCompressedTexSubImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.UInt32, param8: Swift.Int32, param9: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCompressedTexSubImage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.UInt32, param10: Swift.Int32, param11: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCopyBufferSubData(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int, param4: Swift.Int, param5: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCopyTexImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCopyTexSubImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCopyTexSubImage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCopyTextureLevelsAPPLE(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.Int32): void;
export function glCreateProgram(): Swift.UInt32;
/**
 * @paramLabel _
 */
export function glCreateShader(param1: Swift.UInt32): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glCreateShaderProgramvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.UInt32;
/**
 * @paramLabel _
 */
export function glCullFace(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glCurrentPaletteMatrixOES(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteBuffers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteFramebuffers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteFramebuffersOES(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glDeleteProgram(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteProgramPipelinesEXT(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteQueries(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteQueriesEXT(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteRenderbuffers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteRenderbuffersOES(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteSamplers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glDeleteShader(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glDeleteSync(param1: OpenGLES.GLsync): void;
/**
 * @paramLabel _
 */
export function glDeleteSyncAPPLE(param1: OpenGLES.GLsync): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteTextures(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteTransformFeedbacks(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteVertexArrays(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDeleteVertexArraysOES(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glDepthFunc(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glDepthMask(param1: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDepthRangef(param1: Swift.Float, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDepthRangex(param1: Swift.Int32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDetachShader(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glDisable(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glDisableClientState(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glDisableVertexAttribArray(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDiscardFramebufferEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawArrays(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawArraysInstanced(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawArraysInstancedEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawBuffers(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawElements(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawElementsInstanced(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawElementsInstancedEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawRangeElements(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.UInt32, param6: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawTexfOES(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 */
export function glDrawTexfvOES(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawTexiOES(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glDrawTexivOES(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawTexsOES(param1: Swift.Int16, param2: Swift.Int16, param3: Swift.Int16, param4: Swift.Int16, param5: Swift.Int16): void;
/**
 * @paramLabel _
 */
export function glDrawTexsvOES(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glDrawTexxOES(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glDrawTexxvOES(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glEnable(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glEnableClientState(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glEnableVertexAttribArray(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glEndQuery(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glEndQueryEXT(param1: Swift.UInt32): void;
export function glEndTransformFeedback(): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFenceSync(param1: Swift.UInt32, param2: Swift.UInt32): OpenGLES.GLsync;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFenceSyncAPPLE(param1: Swift.UInt32, param2: Swift.UInt32): OpenGLES.GLsync;
export function glFinish(): void;
export function glFlush(): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFlushMappedBufferRange(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFlushMappedBufferRangeEXT(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFogf(param1: Swift.UInt32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFogfv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFogx(param1: Swift.UInt32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glFogxv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFramebufferRenderbuffer(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFramebufferRenderbufferOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFramebufferTexture2D(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFramebufferTexture2DOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFramebufferTextureLayer(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glFrontFace(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFrustumf(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glFrustumx(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenBuffers(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenFramebuffers(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenFramebuffersOES(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenProgramPipelinesEXT(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenQueries(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenQueriesEXT(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenRenderbuffers(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenRenderbuffersOES(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenSamplers(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenTextures(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenTransformFeedbacks(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenVertexArrays(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGenVertexArraysOES(param1: Swift.Int32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function glGenerateMipmap(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glGenerateMipmapOES(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetActiveAttrib(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetActiveUniform(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetActiveUniformBlockName(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetActiveUniformBlockiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetActiveUniformsiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UInt32, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetAttachedShaders(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetAttribLocation(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetBooleanv(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetBufferParameteri64v(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetBufferParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetBufferPointerv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetBufferPointervOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetClipPlanef(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetClipPlanex(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
export function glGetError(): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetFixedv(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetFloatv(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetFragDataLocation(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetFramebufferAttachmentParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetFramebufferAttachmentParameterivOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetInteger64i_v(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetInteger64v(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetInteger64vAPPLE(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetIntegeri_v(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetIntegerv(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetInternalformativ(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetLightfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetLightxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetMaterialfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetMaterialxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetObjectLabelEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetPointerv(param1: Swift.UInt32, param2: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetProgramBinary(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutableRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetProgramInfoLog(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetProgramPipelineInfoLogEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetProgramPipelineivEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetProgramiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetQueryObjectuiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetQueryObjectuivEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetQueryiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetQueryivEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetRenderbufferParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetRenderbufferParameterivOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetSamplerParameterfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetSamplerParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetShaderInfoLog(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetShaderPrecisionFormat(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetShaderSource(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetShaderiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 */
export function glGetString(param1: Swift.UInt32): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetStringi(param1: Swift.UInt32, param2: Swift.UInt32): Swift.UnsafePointer<Swift.UnsafePointer>;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetSynciv(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetSyncivAPPLE(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexEnvfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexEnviv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexEnvxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexParameterfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTexParameterxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetTransformFeedbackVarying(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param5: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param6: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, param7: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformBlockIndex(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.UInt32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformIndices(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformLocation(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): Swift.Int32;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformfv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetUniformuiv(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetVertexAttribIiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetVertexAttribIuiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetVertexAttribPointerv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetVertexAttribfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glGetVertexAttribiv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glHint(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glInsertEventMarkerEXT(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glInvalidateFramebuffer(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glInvalidateSubFramebuffer(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glIsBuffer(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsEnabled(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsFramebuffer(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsFramebufferOES(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsProgram(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsProgramPipelineEXT(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsQuery(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsQueryEXT(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsRenderbuffer(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsRenderbufferOES(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsSampler(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsShader(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsSync(param1: OpenGLES.GLsync): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsSyncAPPLE(param1: OpenGLES.GLsync): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsTexture(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsTransformFeedback(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsVertexArray(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glIsVertexArrayOES(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glLabelObjectEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glLightModelf(param1: Swift.UInt32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glLightModelfv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glLightModelx(param1: Swift.UInt32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glLightModelxv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glLightf(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glLightfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glLightx(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glLightxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glLineWidth(param1: Swift.Float): void;
/**
 * @paramLabel _
 */
export function glLineWidthx(param1: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glLinkProgram(param1: Swift.UInt32): void;
export function glLoadIdentity(): void;
/**
 * @paramLabel _
 */
export function glLoadMatrixf(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glLoadMatrixx(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
export function glLoadPaletteFromModelViewMatrixOES(): void;
/**
 * @paramLabel _
 */
export function glLogicOp(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glMapBufferOES(param1: Swift.UInt32, param2: Swift.UInt32): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMapBufferRange(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int, param4: Swift.UInt32): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMapBufferRangeEXT(param1: Swift.UInt32, param2: Swift.Int, param3: Swift.Int, param4: Swift.UInt32): Swift.UnsafeMutableRawPointer;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMaterialf(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMaterialfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMaterialx(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMaterialxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMatrixIndexPointerOES(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function glMatrixMode(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glMultMatrixf(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glMultMatrixx(param1: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMultiTexCoord4f(param1: Swift.UInt32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glMultiTexCoord4x(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glNormal3f(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glNormal3x(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glNormalPointer(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glOrthof(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glOrthox(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32): void;
export function glPauseTransformFeedback(): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPixelStorei(param1: Swift.UInt32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPointParameterf(param1: Swift.UInt32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPointParameterfv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPointParameterx(param1: Swift.UInt32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPointParameterxv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glPointSize(param1: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glPointSizePointerOES(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 */
export function glPointSizex(param1: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPolygonOffset(param1: Swift.Float, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPolygonOffsetx(param1: Swift.Int32, param2: Swift.Int32): void;
export function glPopGroupMarkerEXT(): void;
export function glPopMatrix(): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramBinary(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafeRawPointer, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramParameteri(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramParameteriEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1fEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1iEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1ivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1uiEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform1uivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2fEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2iEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2ivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2uiEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform2uivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3fEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3iEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3ivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3uiEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform3uivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4fEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float, param6: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4iEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4ivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4uiEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UInt32, param6: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniform4uivEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix2fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix2x3fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix2x4fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix3fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix3x2fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix3x4fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix4fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix4x2fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glProgramUniformMatrix4x3fvEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.UInt8, param5: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glPushGroupMarkerEXT(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
export function glPushMatrix(): void;
/**
 * @paramLabel _
 */
export function glReadBuffer(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glReadPixels(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.UInt32, param6: Swift.UInt32, param7: Swift.UnsafeMutableRawPointer): void;
export function glReleaseShaderCompiler(): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRenderbufferStorage(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRenderbufferStorageMultisample(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRenderbufferStorageMultisampleAPPLE(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRenderbufferStorageOES(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.Int32): void;
export function glResolveMultisampleFramebufferAPPLE(): void;
export function glResumeTransformFeedback(): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRotatef(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glRotatex(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glSampleCoverage(param1: Swift.Float, param2: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glSampleCoveragex(param1: Swift.Int32, param2: Swift.UInt8): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glSamplerParameterf(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glSamplerParameterfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glSamplerParameteri(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glSamplerParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glScalef(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glScalex(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glScissor(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 */
export function glShadeModel(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glShaderBinary(param1: Swift.Int32, param2: Swift.UnsafePointer<Swift.UnsafePointer>, param3: Swift.UInt32, param4: Swift.UnsafeRawPointer, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glShaderSource(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glStencilFunc(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glStencilFuncSeparate(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glStencilMask(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glStencilMaskSeparate(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glStencilOp(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glStencilOpSeparate(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexCoordPointer(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnvf(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnvfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnvi(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnviv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnvx(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexEnvxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.UInt32, param8: Swift.UInt32, param9: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexImage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.UInt32, param9: Swift.UInt32, param10: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameterf(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameterfv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameteri(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameteriv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameterx(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexParameterxv(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexStorage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexStorage2DEXT(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexStorage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexSubImage2D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.UInt32, param8: Swift.UInt32, param9: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTexSubImage3D(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32, param6: Swift.Int32, param7: Swift.Int32, param8: Swift.Int32, param9: Swift.UInt32, param10: Swift.UInt32, param11: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTransformFeedbackVaryings(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTranslatef(param1: Swift.Float, param2: Swift.Float, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glTranslatex(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1f(param1: Swift.Int32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1i(param1: Swift.Int32, param2: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1iv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1ui(param1: Swift.Int32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform1uiv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2f(param1: Swift.Int32, param2: Swift.Float, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2i(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2iv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2ui(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform2uiv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3f(param1: Swift.Int32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3i(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3iv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3ui(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform3uiv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4f(param1: Swift.Int32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4i(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4iv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4ui(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniform4uiv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformBlockBinding(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix2fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix2x3fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix2x4fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix3fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix3x2fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix3x4fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix4fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix4x2fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUniformMatrix4x3fv(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.UInt8, param4: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 */
export function glUnmapBuffer(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glUnmapBufferOES(param1: Swift.UInt32): Swift.UInt8;
/**
 * @paramLabel _
 */
export function glUseProgram(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glUseProgramStagesEXT(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glValidateProgram(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 */
export function glValidateProgramPipelineEXT(param1: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib1f(param1: Swift.UInt32, param2: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib1fv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib2f(param1: Swift.UInt32, param2: Swift.Float, param3: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib2fv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib3f(param1: Swift.UInt32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib3fv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib4f(param1: Swift.UInt32, param2: Swift.Float, param3: Swift.Float, param4: Swift.Float, param5: Swift.Float): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttrib4fv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribDivisor(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribDivisorEXT(param1: Swift.UInt32, param2: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribI4i(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32, param5: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribI4iv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribI4ui(param1: Swift.UInt32, param2: Swift.UInt32, param3: Swift.UInt32, param4: Swift.UInt32, param5: Swift.UInt32): void;
/**
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribI4uiv(param1: Swift.UInt32, param2: Swift.UnsafePointer<Swift.UnsafePointer>): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribIPointer(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.Int32, param5: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexAttribPointer(param1: Swift.UInt32, param2: Swift.Int32, param3: Swift.UInt32, param4: Swift.UInt8, param5: Swift.Int32, param6: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glVertexPointer(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeRawPointer): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glViewport(param1: Swift.Int32, param2: Swift.Int32, param3: Swift.Int32, param4: Swift.Int32): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glWaitSync(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glWaitSyncAPPLE(param1: OpenGLES.GLsync, param2: Swift.UInt32, param3: Swift.UInt64): void;
/**
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 * @paramLabel _
 */
export function glWeightPointerOES(param1: Swift.Int32, param2: Swift.UInt32, param3: Swift.Int32, param4: Swift.UnsafeRawPointer): void;
export var kEAGLColorFormatRGB565: Swift.String
export var kEAGLColorFormatRGBA8: Swift.String
export var kEAGLColorFormatSRGBA8: Swift.String
export var kEAGLDrawablePropertyColorFormat: Swift.String
export var kEAGLDrawablePropertyRetainedBacking: Swift.String
export var EAGL_MAJOR_VERSION: Swift.Int32
export var EAGL_MINOR_VERSION: Swift.Int32
export var GL_ACTIVE_ATTRIBUTES: Swift.Int32
export var GL_ACTIVE_ATTRIBUTE_MAX_LENGTH: Swift.Int32
export var GL_ACTIVE_PROGRAM_EXT: Swift.Int32
export var GL_ACTIVE_TEXTURE: Swift.Int32
export var GL_ACTIVE_UNIFORMS: Swift.Int32
export var GL_ACTIVE_UNIFORM_BLOCKS: Swift.Int32
export var GL_ACTIVE_UNIFORM_BLOCK_MAX_NAME_LENGTH: Swift.Int32
export var GL_ACTIVE_UNIFORM_MAX_LENGTH: Swift.Int32
export var GL_ADD: Swift.Int32
export var GL_ADD_SIGNED: Swift.Int32
export var GL_ALIASED_LINE_WIDTH_RANGE: Swift.Int32
export var GL_ALIASED_POINT_SIZE_RANGE: Swift.Int32
export var GL_ALL_SHADER_BITS_EXT: Swift.UInt32
export var GL_ALPHA: Swift.Int32
export var GL_ALPHA16F_EXT: Swift.Int32
export var GL_ALPHA32F_EXT: Swift.Int32
export var GL_ALPHA8_EXT: Swift.Int32
export var GL_ALPHA_BITS: Swift.Int32
export var GL_ALPHA_SCALE: Swift.Int32
export var GL_ALPHA_TEST: Swift.Int32
export var GL_ALPHA_TEST_FUNC: Swift.Int32
export var GL_ALPHA_TEST_REF: Swift.Int32
export var GL_ALREADY_SIGNALED: Swift.Int32
export var GL_ALREADY_SIGNALED_APPLE: Swift.Int32
export var GL_ALWAYS: Swift.Int32
export var GL_AMBIENT: Swift.Int32
export var GL_AMBIENT_AND_DIFFUSE: Swift.Int32
export var GL_AND: Swift.Int32
export var GL_AND_INVERTED: Swift.Int32
export var GL_AND_REVERSE: Swift.Int32
export var GL_ANY_SAMPLES_PASSED: Swift.Int32
export var GL_ANY_SAMPLES_PASSED_CONSERVATIVE: Swift.Int32
export var GL_ANY_SAMPLES_PASSED_CONSERVATIVE_EXT: Swift.Int32
export var GL_ANY_SAMPLES_PASSED_EXT: Swift.Int32
export var GL_APPLE_clip_distance: Swift.Int32
export var GL_APPLE_color_buffer_packed_float: Swift.Int32
export var GL_APPLE_copy_texture_levels: Swift.Int32
export var GL_APPLE_framebuffer_multisample: Swift.Int32
export var GL_APPLE_rgb_422: Swift.Int32
export var GL_APPLE_sync: Swift.Int32
export var GL_APPLE_texture_2D_limited_npot: Swift.Int32
export var GL_APPLE_texture_format_BGRA8888: Swift.Int32
export var GL_APPLE_texture_max_level: Swift.Int32
export var GL_APPLE_texture_packed_float: Swift.Int32
export var GL_ARRAY_BUFFER: Swift.Int32
export var GL_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_ATTACHED_SHADERS: Swift.Int32
export var GL_BACK: Swift.Int32
export var GL_BGRA: Swift.Int32
export var GL_BGRA8_EXT: Swift.Int32
export var GL_BGRA_EXT: Swift.Int32
export var GL_BGRA_IMG: Swift.Int32
export var GL_BLEND: Swift.Int32
export var GL_BLEND_COLOR: Swift.Int32
export var GL_BLEND_DST: Swift.Int32
export var GL_BLEND_DST_ALPHA: Swift.Int32
export var GL_BLEND_DST_ALPHA_OES: Swift.Int32
export var GL_BLEND_DST_RGB: Swift.Int32
export var GL_BLEND_DST_RGB_OES: Swift.Int32
export var GL_BLEND_EQUATION: Swift.Int32
export var GL_BLEND_EQUATION_ALPHA: Swift.Int32
export var GL_BLEND_EQUATION_ALPHA_OES: Swift.Int32
export var GL_BLEND_EQUATION_OES: Swift.Int32
export var GL_BLEND_EQUATION_RGB: Swift.Int32
export var GL_BLEND_EQUATION_RGB_OES: Swift.Int32
export var GL_BLEND_SRC: Swift.Int32
export var GL_BLEND_SRC_ALPHA: Swift.Int32
export var GL_BLEND_SRC_ALPHA_OES: Swift.Int32
export var GL_BLEND_SRC_RGB: Swift.Int32
export var GL_BLEND_SRC_RGB_OES: Swift.Int32
export var GL_BLUE: Swift.Int32
export var GL_BLUE_BITS: Swift.Int32
export var GL_BOOL: Swift.Int32
export var GL_BOOL_VEC2: Swift.Int32
export var GL_BOOL_VEC3: Swift.Int32
export var GL_BOOL_VEC4: Swift.Int32
export var GL_BUFFER_ACCESS_FLAGS: Swift.Int32
export var GL_BUFFER_ACCESS_OES: Swift.Int32
export var GL_BUFFER_MAPPED: Swift.Int32
export var GL_BUFFER_MAPPED_OES: Swift.Int32
export var GL_BUFFER_MAP_LENGTH: Swift.Int32
export var GL_BUFFER_MAP_OFFSET: Swift.Int32
export var GL_BUFFER_MAP_POINTER: Swift.Int32
export var GL_BUFFER_MAP_POINTER_OES: Swift.Int32
export var GL_BUFFER_OBJECT_EXT: Swift.Int32
export var GL_BUFFER_SIZE: Swift.Int32
export var GL_BUFFER_USAGE: Swift.Int32
export var GL_BYTE: Swift.Int32
export var GL_CCW: Swift.Int32
export var GL_CLAMP_TO_EDGE: Swift.Int32
export var GL_CLEAR: Swift.Int32
export var GL_CLIENT_ACTIVE_TEXTURE: Swift.Int32
export var GL_CLIP_DISTANCE0_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE1_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE2_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE3_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE4_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE5_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE6_APPLE: Swift.Int32
export var GL_CLIP_DISTANCE7_APPLE: Swift.Int32
export var GL_CLIP_PLANE0: Swift.Int32
export var GL_CLIP_PLANE1: Swift.Int32
export var GL_CLIP_PLANE2: Swift.Int32
export var GL_CLIP_PLANE3: Swift.Int32
export var GL_CLIP_PLANE4: Swift.Int32
export var GL_CLIP_PLANE5: Swift.Int32
export var GL_COLOR: Swift.Int32
export var GL_COLOR_ARRAY: Swift.Int32
export var GL_COLOR_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_COLOR_ARRAY_POINTER: Swift.Int32
export var GL_COLOR_ARRAY_SIZE: Swift.Int32
export var GL_COLOR_ARRAY_STRIDE: Swift.Int32
export var GL_COLOR_ARRAY_TYPE: Swift.Int32
export var GL_COLOR_ATTACHMENT0: Swift.Int32
export var GL_COLOR_ATTACHMENT0_OES: Swift.Int32
export var GL_COLOR_ATTACHMENT1: Swift.Int32
export var GL_COLOR_ATTACHMENT10: Swift.Int32
export var GL_COLOR_ATTACHMENT11: Swift.Int32
export var GL_COLOR_ATTACHMENT12: Swift.Int32
export var GL_COLOR_ATTACHMENT13: Swift.Int32
export var GL_COLOR_ATTACHMENT14: Swift.Int32
export var GL_COLOR_ATTACHMENT15: Swift.Int32
export var GL_COLOR_ATTACHMENT2: Swift.Int32
export var GL_COLOR_ATTACHMENT3: Swift.Int32
export var GL_COLOR_ATTACHMENT4: Swift.Int32
export var GL_COLOR_ATTACHMENT5: Swift.Int32
export var GL_COLOR_ATTACHMENT6: Swift.Int32
export var GL_COLOR_ATTACHMENT7: Swift.Int32
export var GL_COLOR_ATTACHMENT8: Swift.Int32
export var GL_COLOR_ATTACHMENT9: Swift.Int32
export var GL_COLOR_BUFFER_BIT: Swift.Int32
export var GL_COLOR_CLEAR_VALUE: Swift.Int32
export var GL_COLOR_EXT: Swift.Int32
export var GL_COLOR_LOGIC_OP: Swift.Int32
export var GL_COLOR_MATERIAL: Swift.Int32
export var GL_COLOR_WRITEMASK: Swift.Int32
export var GL_COMBINE: Swift.Int32
export var GL_COMBINE_ALPHA: Swift.Int32
export var GL_COMBINE_RGB: Swift.Int32
export var GL_COMPARE_REF_TO_TEXTURE: Swift.Int32
export var GL_COMPARE_REF_TO_TEXTURE_EXT: Swift.Int32
export var GL_COMPILE_STATUS: Swift.Int32
export var GL_COMPRESSED_R11_EAC: Swift.Int32
export var GL_COMPRESSED_RG11_EAC: Swift.Int32
export var GL_COMPRESSED_RGB8_ETC2: Swift.Int32
export var GL_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2: Swift.Int32
export var GL_COMPRESSED_RGBA8_ETC2_EAC: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_10x10_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_10x5_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_10x6_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_10x8_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_12x10_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_12x12_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_4x4_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_5x4_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_5x5_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_6x5_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_6x6_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_8x5_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_8x6_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_ASTC_8x8_KHR: Swift.Int32
export var GL_COMPRESSED_RGBA_PVRTC_2BPPV1_IMG: Swift.Int32
export var GL_COMPRESSED_RGBA_PVRTC_4BPPV1_IMG: Swift.Int32
export var GL_COMPRESSED_RGB_PVRTC_2BPPV1_IMG: Swift.Int32
export var GL_COMPRESSED_RGB_PVRTC_4BPPV1_IMG: Swift.Int32
export var GL_COMPRESSED_SIGNED_R11_EAC: Swift.Int32
export var GL_COMPRESSED_SIGNED_RG11_EAC: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR: Swift.Int32
export var GL_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC: Swift.Int32
export var GL_COMPRESSED_SRGB8_ETC2: Swift.Int32
export var GL_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2: Swift.Int32
export var GL_COMPRESSED_SRGB_ALPHA_PVRTC_2BPPV1_EXT: Swift.Int32
export var GL_COMPRESSED_SRGB_ALPHA_PVRTC_4BPPV1_EXT: Swift.Int32
export var GL_COMPRESSED_SRGB_PVRTC_2BPPV1_EXT: Swift.Int32
export var GL_COMPRESSED_SRGB_PVRTC_4BPPV1_EXT: Swift.Int32
export var GL_COMPRESSED_TEXTURE_FORMATS: Swift.Int32
export var GL_CONDITION_SATISFIED: Swift.Int32
export var GL_CONDITION_SATISFIED_APPLE: Swift.Int32
export var GL_CONSTANT: Swift.Int32
export var GL_CONSTANT_ALPHA: Swift.Int32
export var GL_CONSTANT_ATTENUATION: Swift.Int32
export var GL_CONSTANT_COLOR: Swift.Int32
export var GL_COORD_REPLACE_OES: Swift.Int32
export var GL_COPY: Swift.Int32
export var GL_COPY_INVERTED: Swift.Int32
export var GL_COPY_READ_BUFFER: Swift.Int32
export var GL_COPY_READ_BUFFER_BINDING: Swift.Int32
export var GL_COPY_WRITE_BUFFER: Swift.Int32
export var GL_COPY_WRITE_BUFFER_BINDING: Swift.Int32
export var GL_CULL_FACE: Swift.Int32
export var GL_CULL_FACE_MODE: Swift.Int32
export var GL_CURRENT_COLOR: Swift.Int32
export var GL_CURRENT_NORMAL: Swift.Int32
export var GL_CURRENT_PALETTE_MATRIX_OES: Swift.Int32
export var GL_CURRENT_PROGRAM: Swift.Int32
export var GL_CURRENT_QUERY: Swift.Int32
export var GL_CURRENT_QUERY_EXT: Swift.Int32
export var GL_CURRENT_TEXTURE_COORDS: Swift.Int32
export var GL_CURRENT_VERTEX_ATTRIB: Swift.Int32
export var GL_CW: Swift.Int32
export var GL_DECAL: Swift.Int32
export var GL_DECR: Swift.Int32
export var GL_DECR_WRAP: Swift.Int32
export var GL_DECR_WRAP_OES: Swift.Int32
export var GL_DELETE_STATUS: Swift.Int32
export var GL_DEPTH: Swift.Int32
export var GL_DEPTH24_STENCIL8: Swift.Int32
export var GL_DEPTH24_STENCIL8_OES: Swift.Int32
export var GL_DEPTH32F_STENCIL8: Swift.Int32
export var GL_DEPTH_ATTACHMENT: Swift.Int32
export var GL_DEPTH_ATTACHMENT_OES: Swift.Int32
export var GL_DEPTH_BITS: Swift.Int32
export var GL_DEPTH_BUFFER_BIT: Swift.Int32
export var GL_DEPTH_CLEAR_VALUE: Swift.Int32
export var GL_DEPTH_COMPONENT: Swift.Int32
export var GL_DEPTH_COMPONENT16: Swift.Int32
export var GL_DEPTH_COMPONENT16_OES: Swift.Int32
export var GL_DEPTH_COMPONENT24: Swift.Int32
export var GL_DEPTH_COMPONENT24_OES: Swift.Int32
export var GL_DEPTH_COMPONENT32F: Swift.Int32
export var GL_DEPTH_COMPONENT32_OES: Swift.Int32
export var GL_DEPTH_EXT: Swift.Int32
export var GL_DEPTH_FUNC: Swift.Int32
export var GL_DEPTH_RANGE: Swift.Int32
export var GL_DEPTH_STENCIL: Swift.Int32
export var GL_DEPTH_STENCIL_ATTACHMENT: Swift.Int32
export var GL_DEPTH_STENCIL_OES: Swift.Int32
export var GL_DEPTH_TEST: Swift.Int32
export var GL_DEPTH_WRITEMASK: Swift.Int32
export var GL_DIFFUSE: Swift.Int32
export var GL_DITHER: Swift.Int32
export var GL_DONT_CARE: Swift.Int32
export var GL_DOT3_RGB: Swift.Int32
export var GL_DOT3_RGBA: Swift.Int32
export var GL_DRAW_BUFFER0: Swift.Int32
export var GL_DRAW_BUFFER1: Swift.Int32
export var GL_DRAW_BUFFER10: Swift.Int32
export var GL_DRAW_BUFFER11: Swift.Int32
export var GL_DRAW_BUFFER12: Swift.Int32
export var GL_DRAW_BUFFER13: Swift.Int32
export var GL_DRAW_BUFFER14: Swift.Int32
export var GL_DRAW_BUFFER15: Swift.Int32
export var GL_DRAW_BUFFER2: Swift.Int32
export var GL_DRAW_BUFFER3: Swift.Int32
export var GL_DRAW_BUFFER4: Swift.Int32
export var GL_DRAW_BUFFER5: Swift.Int32
export var GL_DRAW_BUFFER6: Swift.Int32
export var GL_DRAW_BUFFER7: Swift.Int32
export var GL_DRAW_BUFFER8: Swift.Int32
export var GL_DRAW_BUFFER9: Swift.Int32
export var GL_DRAW_FRAMEBUFFER: Swift.Int32
export var GL_DRAW_FRAMEBUFFER_APPLE: Swift.Int32
export var GL_DRAW_FRAMEBUFFER_BINDING: Swift.Int32
export var GL_DRAW_FRAMEBUFFER_BINDING_APPLE: Swift.Int32
export var GL_DST_ALPHA: Swift.Int32
export var GL_DST_COLOR: Swift.Int32
export var GL_DYNAMIC_COPY: Swift.Int32
export var GL_DYNAMIC_DRAW: Swift.Int32
export var GL_DYNAMIC_READ: Swift.Int32
export var GL_ELEMENT_ARRAY_BUFFER: Swift.Int32
export var GL_ELEMENT_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_EMISSION: Swift.Int32
export var GL_EQUAL: Swift.Int32
export var GL_EQUIV: Swift.Int32
export var GL_ES_VERSION_2_0: Swift.Int32
export var GL_ES_VERSION_3_0: Swift.Int32
export var GL_EXP: Swift.Int32
export var GL_EXP2: Swift.Int32
export var GL_EXTENSIONS: Swift.Int32
export var GL_EXT_blend_minmax: Swift.Int32
export var GL_EXT_color_buffer_half_float: Swift.Int32
export var GL_EXT_debug_label: Swift.Int32
export var GL_EXT_debug_marker: Swift.Int32
export var GL_EXT_discard_framebuffer: Swift.Int32
export var GL_EXT_draw_instanced: Swift.Int32
export var GL_EXT_instanced_arrays: Swift.Int32
export var GL_EXT_map_buffer_range: Swift.Int32
export var GL_EXT_occlusion_query_boolean: Swift.Int32
export var GL_EXT_pvrtc_sRGB: Swift.Int32
export var GL_EXT_read_format_bgra: Swift.Int32
export var GL_EXT_sRGB: Swift.Int32
export var GL_EXT_separate_shader_objects: Swift.Int32
export var GL_EXT_shader_framebuffer_fetch: Swift.Int32
export var GL_EXT_shader_texture_lod: Swift.Int32
export var GL_EXT_shadow_samplers: Swift.Int32
export var GL_EXT_texture_filter_anisotropic: Swift.Int32
export var GL_EXT_texture_lod_bias: Swift.Int32
export var GL_EXT_texture_rg: Swift.Int32
export var GL_EXT_texture_storage: Swift.Int32
export var GL_FALSE: Swift.Int32
export var GL_FASTEST: Swift.Int32
export var GL_FIXED: Swift.Int32
export var GL_FLAT: Swift.Int32
export var GL_FLOAT: Swift.Int32
export var GL_FLOAT_32_UNSIGNED_INT_24_8_REV: Swift.Int32
export var GL_FLOAT_MAT2: Swift.Int32
export var GL_FLOAT_MAT2x3: Swift.Int32
export var GL_FLOAT_MAT2x4: Swift.Int32
export var GL_FLOAT_MAT3: Swift.Int32
export var GL_FLOAT_MAT3x2: Swift.Int32
export var GL_FLOAT_MAT3x4: Swift.Int32
export var GL_FLOAT_MAT4: Swift.Int32
export var GL_FLOAT_MAT4x2: Swift.Int32
export var GL_FLOAT_MAT4x3: Swift.Int32
export var GL_FLOAT_VEC2: Swift.Int32
export var GL_FLOAT_VEC3: Swift.Int32
export var GL_FLOAT_VEC4: Swift.Int32
export var GL_FOG: Swift.Int32
export var GL_FOG_COLOR: Swift.Int32
export var GL_FOG_DENSITY: Swift.Int32
export var GL_FOG_END: Swift.Int32
export var GL_FOG_HINT: Swift.Int32
export var GL_FOG_MODE: Swift.Int32
export var GL_FOG_START: Swift.Int32
export var GL_FRAGMENT_SHADER: Swift.Int32
export var GL_FRAGMENT_SHADER_BIT_EXT: Swift.Int32
export var GL_FRAGMENT_SHADER_DERIVATIVE_HINT: Swift.Int32
export var GL_FRAGMENT_SHADER_DERIVATIVE_HINT_OES: Swift.Int32
export var GL_FRAGMENT_SHADER_DISCARDS_SAMPLES_EXT: Swift.Int32
export var GL_FRAMEBUFFER: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_ALPHA_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_BLUE_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_COLOR_ENCODING_EXT: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_COMPONENT_TYPE_EXT: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_GREEN_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_OBJECT_NAME: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_OBJECT_NAME_OES: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE_OES: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_RED_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_STENCIL_SIZE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_TEXTURE_CUBE_MAP_FACE_OES: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_TEXTURE_LAYER: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL: Swift.Int32
export var GL_FRAMEBUFFER_ATTACHMENT_TEXTURE_LEVEL_OES: Swift.Int32
export var GL_FRAMEBUFFER_BINDING: Swift.Int32
export var GL_FRAMEBUFFER_BINDING_OES: Swift.Int32
export var GL_FRAMEBUFFER_COMPLETE: Swift.Int32
export var GL_FRAMEBUFFER_COMPLETE_OES: Swift.Int32
export var GL_FRAMEBUFFER_DEFAULT: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_ATTACHMENT: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_ATTACHMENT_OES: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_DIMENSIONS: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_DIMENSIONS_OES: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_FORMATS_OES: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT_OES: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_MULTISAMPLE: Swift.Int32
export var GL_FRAMEBUFFER_INCOMPLETE_MULTISAMPLE_APPLE: Swift.Int32
export var GL_FRAMEBUFFER_OES: Swift.Int32
export var GL_FRAMEBUFFER_UNDEFINED: Swift.Int32
export var GL_FRAMEBUFFER_UNSUPPORTED: Swift.Int32
export var GL_FRAMEBUFFER_UNSUPPORTED_OES: Swift.Int32
export var GL_FRONT: Swift.Int32
export var GL_FRONT_AND_BACK: Swift.Int32
export var GL_FRONT_FACE: Swift.Int32
export var GL_FUNC_ADD: Swift.Int32
export var GL_FUNC_ADD_OES: Swift.Int32
export var GL_FUNC_REVERSE_SUBTRACT: Swift.Int32
export var GL_FUNC_REVERSE_SUBTRACT_OES: Swift.Int32
export var GL_FUNC_SUBTRACT: Swift.Int32
export var GL_FUNC_SUBTRACT_OES: Swift.Int32
export var GL_GENERATE_MIPMAP: Swift.Int32
export var GL_GENERATE_MIPMAP_HINT: Swift.Int32
export var GL_GEQUAL: Swift.Int32
export var GL_GREATER: Swift.Int32
export var GL_GREEN: Swift.Int32
export var GL_GREEN_BITS: Swift.Int32
export var GL_HALF_FLOAT: Swift.Int32
export var GL_HALF_FLOAT_OES: Swift.Int32
export var GL_HIGH_FLOAT: Swift.Int32
export var GL_HIGH_INT: Swift.Int32
export var GL_IMG_read_format: Swift.Int32
export var GL_IMG_texture_compression_pvrtc: Swift.Int32
export var GL_IMPLEMENTATION_COLOR_READ_FORMAT: Swift.Int32
export var GL_IMPLEMENTATION_COLOR_READ_FORMAT_OES: Swift.Int32
export var GL_IMPLEMENTATION_COLOR_READ_TYPE: Swift.Int32
export var GL_IMPLEMENTATION_COLOR_READ_TYPE_OES: Swift.Int32
export var GL_INCR: Swift.Int32
export var GL_INCR_WRAP: Swift.Int32
export var GL_INCR_WRAP_OES: Swift.Int32
export var GL_INFO_LOG_LENGTH: Swift.Int32
export var GL_INT: Swift.Int32
export var GL_INTERLEAVED_ATTRIBS: Swift.Int32
export var GL_INTERPOLATE: Swift.Int32
export var GL_INT_2_10_10_10_REV: Swift.Int32
export var GL_INT_SAMPLER_2D: Swift.Int32
export var GL_INT_SAMPLER_2D_ARRAY: Swift.Int32
export var GL_INT_SAMPLER_3D: Swift.Int32
export var GL_INT_SAMPLER_CUBE: Swift.Int32
export var GL_INT_VEC2: Swift.Int32
export var GL_INT_VEC3: Swift.Int32
export var GL_INT_VEC4: Swift.Int32
export var GL_INVALID_ENUM: Swift.Int32
export var GL_INVALID_FRAMEBUFFER_OPERATION: Swift.Int32
export var GL_INVALID_FRAMEBUFFER_OPERATION_OES: Swift.Int32
export var GL_INVALID_INDEX: Swift.UInt32
export var GL_INVALID_OPERATION: Swift.Int32
export var GL_INVALID_VALUE: Swift.Int32
export var GL_INVERT: Swift.Int32
export var GL_KEEP: Swift.Int32
export var GL_KHR_texture_compression_astc_ldr: Swift.Int32
export var GL_LEQUAL: Swift.Int32
export var GL_LESS: Swift.Int32
export var GL_LIGHT0: Swift.Int32
export var GL_LIGHT1: Swift.Int32
export var GL_LIGHT2: Swift.Int32
export var GL_LIGHT3: Swift.Int32
export var GL_LIGHT4: Swift.Int32
export var GL_LIGHT5: Swift.Int32
export var GL_LIGHT6: Swift.Int32
export var GL_LIGHT7: Swift.Int32
export var GL_LIGHTING: Swift.Int32
export var GL_LIGHT_MODEL_AMBIENT: Swift.Int32
export var GL_LIGHT_MODEL_TWO_SIDE: Swift.Int32
export var GL_LINEAR: Swift.Int32
export var GL_LINEAR_ATTENUATION: Swift.Int32
export var GL_LINEAR_MIPMAP_LINEAR: Swift.Int32
export var GL_LINEAR_MIPMAP_NEAREST: Swift.Int32
export var GL_LINES: Swift.Int32
export var GL_LINE_LOOP: Swift.Int32
export var GL_LINE_SMOOTH: Swift.Int32
export var GL_LINE_SMOOTH_HINT: Swift.Int32
export var GL_LINE_STRIP: Swift.Int32
export var GL_LINE_WIDTH: Swift.Int32
export var GL_LINK_STATUS: Swift.Int32
export var GL_LOGIC_OP_MODE: Swift.Int32
export var GL_LOW_FLOAT: Swift.Int32
export var GL_LOW_INT: Swift.Int32
export var GL_LUMINANCE: Swift.Int32
export var GL_LUMINANCE16F_EXT: Swift.Int32
export var GL_LUMINANCE32F_EXT: Swift.Int32
export var GL_LUMINANCE8_ALPHA8_EXT: Swift.Int32
export var GL_LUMINANCE8_EXT: Swift.Int32
export var GL_LUMINANCE_ALPHA: Swift.Int32
export var GL_LUMINANCE_ALPHA16F_EXT: Swift.Int32
export var GL_LUMINANCE_ALPHA32F_EXT: Swift.Int32
export var GL_MAJOR_VERSION: Swift.Int32
export var GL_MAP_FLUSH_EXPLICIT_BIT: Swift.Int32
export var GL_MAP_FLUSH_EXPLICIT_BIT_EXT: Swift.Int32
export var GL_MAP_INVALIDATE_BUFFER_BIT: Swift.Int32
export var GL_MAP_INVALIDATE_BUFFER_BIT_EXT: Swift.Int32
export var GL_MAP_INVALIDATE_RANGE_BIT: Swift.Int32
export var GL_MAP_INVALIDATE_RANGE_BIT_EXT: Swift.Int32
export var GL_MAP_READ_BIT: Swift.Int32
export var GL_MAP_READ_BIT_EXT: Swift.Int32
export var GL_MAP_UNSYNCHRONIZED_BIT: Swift.Int32
export var GL_MAP_UNSYNCHRONIZED_BIT_EXT: Swift.Int32
export var GL_MAP_WRITE_BIT: Swift.Int32
export var GL_MAP_WRITE_BIT_EXT: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_BUFFER_BINDING_OES: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_OES: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_POINTER_OES: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_SIZE_OES: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_STRIDE_OES: Swift.Int32
export var GL_MATRIX_INDEX_ARRAY_TYPE_OES: Swift.Int32
export var GL_MATRIX_MODE: Swift.Int32
export var GL_MATRIX_PALETTE_OES: Swift.Int32
export var GL_MAX: Swift.Int32
export var GL_MAX_3D_TEXTURE_SIZE: Swift.Int32
export var GL_MAX_ARRAY_TEXTURE_LAYERS: Swift.Int32
export var GL_MAX_CLIP_DISTANCES_APPLE: Swift.Int32
export var GL_MAX_CLIP_PLANES: Swift.Int32
export var GL_MAX_COLOR_ATTACHMENTS: Swift.Int32
export var GL_MAX_COMBINED_FRAGMENT_UNIFORM_COMPONENTS: Swift.Int32
export var GL_MAX_COMBINED_TEXTURE_IMAGE_UNITS: Swift.Int32
export var GL_MAX_COMBINED_UNIFORM_BLOCKS: Swift.Int32
export var GL_MAX_COMBINED_VERTEX_UNIFORM_COMPONENTS: Swift.Int32
export var GL_MAX_CUBE_MAP_TEXTURE_SIZE: Swift.Int32
export var GL_MAX_DRAW_BUFFERS: Swift.Int32
export var GL_MAX_ELEMENTS_INDICES: Swift.Int32
export var GL_MAX_ELEMENTS_VERTICES: Swift.Int32
export var GL_MAX_ELEMENT_INDEX: Swift.Int32
export var GL_MAX_EXT: Swift.Int32
export var GL_MAX_FRAGMENT_INPUT_COMPONENTS: Swift.Int32
export var GL_MAX_FRAGMENT_UNIFORM_BLOCKS: Swift.Int32
export var GL_MAX_FRAGMENT_UNIFORM_COMPONENTS: Swift.Int32
export var GL_MAX_FRAGMENT_UNIFORM_VECTORS: Swift.Int32
export var GL_MAX_LIGHTS: Swift.Int32
export var GL_MAX_MODELVIEW_STACK_DEPTH: Swift.Int32
export var GL_MAX_PALETTE_MATRICES_OES: Swift.Int32
export var GL_MAX_PROGRAM_TEXEL_OFFSET: Swift.Int32
export var GL_MAX_PROJECTION_STACK_DEPTH: Swift.Int32
export var GL_MAX_RENDERBUFFER_SIZE: Swift.Int32
export var GL_MAX_RENDERBUFFER_SIZE_OES: Swift.Int32
export var GL_MAX_SAMPLES: Swift.Int32
export var GL_MAX_SAMPLES_APPLE: Swift.Int32
export var GL_MAX_SERVER_WAIT_TIMEOUT: Swift.Int32
export var GL_MAX_SERVER_WAIT_TIMEOUT_APPLE: Swift.Int32
export var GL_MAX_TEXTURE_IMAGE_UNITS: Swift.Int32
export var GL_MAX_TEXTURE_LOD_BIAS: Swift.Int32
export var GL_MAX_TEXTURE_LOD_BIAS_EXT: Swift.Int32
export var GL_MAX_TEXTURE_MAX_ANISOTROPY_EXT: Swift.Int32
export var GL_MAX_TEXTURE_SIZE: Swift.Int32
export var GL_MAX_TEXTURE_STACK_DEPTH: Swift.Int32
export var GL_MAX_TEXTURE_UNITS: Swift.Int32
export var GL_MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS: Swift.Int32
export var GL_MAX_TRANSFORM_FEEDBACK_SEPARATE_ATTRIBS: Swift.Int32
export var GL_MAX_TRANSFORM_FEEDBACK_SEPARATE_COMPONENTS: Swift.Int32
export var GL_MAX_UNIFORM_BLOCK_SIZE: Swift.Int32
export var GL_MAX_UNIFORM_BUFFER_BINDINGS: Swift.Int32
export var GL_MAX_VARYING_COMPONENTS: Swift.Int32
export var GL_MAX_VARYING_VECTORS: Swift.Int32
export var GL_MAX_VERTEX_ATTRIBS: Swift.Int32
export var GL_MAX_VERTEX_OUTPUT_COMPONENTS: Swift.Int32
export var GL_MAX_VERTEX_TEXTURE_IMAGE_UNITS: Swift.Int32
export var GL_MAX_VERTEX_UNIFORM_BLOCKS: Swift.Int32
export var GL_MAX_VERTEX_UNIFORM_COMPONENTS: Swift.Int32
export var GL_MAX_VERTEX_UNIFORM_VECTORS: Swift.Int32
export var GL_MAX_VERTEX_UNITS_OES: Swift.Int32
export var GL_MAX_VIEWPORT_DIMS: Swift.Int32
export var GL_MEDIUM_FLOAT: Swift.Int32
export var GL_MEDIUM_INT: Swift.Int32
export var GL_MIN: Swift.Int32
export var GL_MINOR_VERSION: Swift.Int32
export var GL_MIN_EXT: Swift.Int32
export var GL_MIN_PROGRAM_TEXEL_OFFSET: Swift.Int32
export var GL_MIRRORED_REPEAT: Swift.Int32
export var GL_MIRRORED_REPEAT_OES: Swift.Int32
export var GL_MODELVIEW: Swift.Int32
export var GL_MODELVIEW_MATRIX: Swift.Int32
export var GL_MODELVIEW_MATRIX_FLOAT_AS_INT_BITS_OES: Swift.Int32
export var GL_MODELVIEW_STACK_DEPTH: Swift.Int32
export var GL_MODULATE: Swift.Int32
export var GL_MULTISAMPLE: Swift.Int32
export var GL_NAND: Swift.Int32
export var GL_NEAREST: Swift.Int32
export var GL_NEAREST_MIPMAP_LINEAR: Swift.Int32
export var GL_NEAREST_MIPMAP_NEAREST: Swift.Int32
export var GL_NEVER: Swift.Int32
export var GL_NICEST: Swift.Int32
export var GL_NONE: Swift.Int32
export var GL_NOOP: Swift.Int32
export var GL_NOR: Swift.Int32
export var GL_NORMALIZE: Swift.Int32
export var GL_NORMAL_ARRAY: Swift.Int32
export var GL_NORMAL_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_NORMAL_ARRAY_POINTER: Swift.Int32
export var GL_NORMAL_ARRAY_STRIDE: Swift.Int32
export var GL_NORMAL_ARRAY_TYPE: Swift.Int32
export var GL_NOTEQUAL: Swift.Int32
export var GL_NO_ERROR: Swift.Int32
export var GL_NUM_COMPRESSED_TEXTURE_FORMATS: Swift.Int32
export var GL_NUM_EXTENSIONS: Swift.Int32
export var GL_NUM_PROGRAM_BINARY_FORMATS: Swift.Int32
export var GL_NUM_SAMPLE_COUNTS: Swift.Int32
export var GL_NUM_SHADER_BINARY_FORMATS: Swift.Int32
export var GL_OBJECT_TYPE: Swift.Int32
export var GL_OBJECT_TYPE_APPLE: Swift.Int32
export var GL_OES_VERSION_1_0: Swift.Int32
export var GL_OES_VERSION_1_1: Swift.Int32
export var GL_OES_blend_equation_separate: Swift.Int32
export var GL_OES_blend_func_separate: Swift.Int32
export var GL_OES_blend_subtract: Swift.Int32
export var GL_OES_byte_coordinates: Swift.Int32
export var GL_OES_compressed_paletted_texture: Swift.Int32
export var GL_OES_depth24: Swift.Int32
export var GL_OES_depth_texture: Swift.Int32
export var GL_OES_draw_texture: Swift.Int32
export var GL_OES_element_index_uint: Swift.Int32
export var GL_OES_fbo_render_mipmap: Swift.Int32
export var GL_OES_fixed_point: Swift.Int32
export var GL_OES_framebuffer_object: Swift.Int32
export var GL_OES_mapbuffer: Swift.Int32
export var GL_OES_matrix_get: Swift.Int32
export var GL_OES_matrix_palette: Swift.Int32
export var GL_OES_packed_depth_stencil: Swift.Int32
export var GL_OES_point_size_array: Swift.Int32
export var GL_OES_point_sprite: Swift.Int32
export var GL_OES_read_format: Swift.Int32
export var GL_OES_rgb8_rgba8: Swift.Int32
export var GL_OES_single_precision: Swift.Int32
export var GL_OES_standard_derivatives: Swift.Int32
export var GL_OES_stencil8: Swift.Int32
export var GL_OES_stencil_wrap: Swift.Int32
export var GL_OES_texture_float: Swift.Int32
export var GL_OES_texture_half_float: Swift.Int32
export var GL_OES_texture_half_float_linear: Swift.Int32
export var GL_OES_texture_mirrored_repeat: Swift.Int32
export var GL_OES_vertex_array_object: Swift.Int32
export var GL_ONE: Swift.Int32
export var GL_ONE_MINUS_CONSTANT_ALPHA: Swift.Int32
export var GL_ONE_MINUS_CONSTANT_COLOR: Swift.Int32
export var GL_ONE_MINUS_DST_ALPHA: Swift.Int32
export var GL_ONE_MINUS_DST_COLOR: Swift.Int32
export var GL_ONE_MINUS_SRC_ALPHA: Swift.Int32
export var GL_ONE_MINUS_SRC_COLOR: Swift.Int32
export var GL_OPERAND0_ALPHA: Swift.Int32
export var GL_OPERAND0_RGB: Swift.Int32
export var GL_OPERAND1_ALPHA: Swift.Int32
export var GL_OPERAND1_RGB: Swift.Int32
export var GL_OPERAND2_ALPHA: Swift.Int32
export var GL_OPERAND2_RGB: Swift.Int32
export var GL_OR: Swift.Int32
export var GL_OR_INVERTED: Swift.Int32
export var GL_OR_REVERSE: Swift.Int32
export var GL_OUT_OF_MEMORY: Swift.Int32
export var GL_PACK_ALIGNMENT: Swift.Int32
export var GL_PACK_ROW_LENGTH: Swift.Int32
export var GL_PACK_SKIP_PIXELS: Swift.Int32
export var GL_PACK_SKIP_ROWS: Swift.Int32
export var GL_PALETTE4_R5_G6_B5_OES: Swift.Int32
export var GL_PALETTE4_RGB5_A1_OES: Swift.Int32
export var GL_PALETTE4_RGB8_OES: Swift.Int32
export var GL_PALETTE4_RGBA4_OES: Swift.Int32
export var GL_PALETTE4_RGBA8_OES: Swift.Int32
export var GL_PALETTE8_R5_G6_B5_OES: Swift.Int32
export var GL_PALETTE8_RGB5_A1_OES: Swift.Int32
export var GL_PALETTE8_RGB8_OES: Swift.Int32
export var GL_PALETTE8_RGBA4_OES: Swift.Int32
export var GL_PALETTE8_RGBA8_OES: Swift.Int32
export var GL_PERSPECTIVE_CORRECTION_HINT: Swift.Int32
export var GL_PIXEL_PACK_BUFFER: Swift.Int32
export var GL_PIXEL_PACK_BUFFER_BINDING: Swift.Int32
export var GL_PIXEL_UNPACK_BUFFER: Swift.Int32
export var GL_PIXEL_UNPACK_BUFFER_BINDING: Swift.Int32
export var GL_POINTS: Swift.Int32
export var GL_POINT_DISTANCE_ATTENUATION: Swift.Int32
export var GL_POINT_FADE_THRESHOLD_SIZE: Swift.Int32
export var GL_POINT_SIZE: Swift.Int32
export var GL_POINT_SIZE_ARRAY_BUFFER_BINDING_OES: Swift.Int32
export var GL_POINT_SIZE_ARRAY_OES: Swift.Int32
export var GL_POINT_SIZE_ARRAY_POINTER_OES: Swift.Int32
export var GL_POINT_SIZE_ARRAY_STRIDE_OES: Swift.Int32
export var GL_POINT_SIZE_ARRAY_TYPE_OES: Swift.Int32
export var GL_POINT_SIZE_MAX: Swift.Int32
export var GL_POINT_SIZE_MIN: Swift.Int32
export var GL_POINT_SMOOTH: Swift.Int32
export var GL_POINT_SMOOTH_HINT: Swift.Int32
export var GL_POINT_SPRITE_OES: Swift.Int32
export var GL_POLYGON_OFFSET_FACTOR: Swift.Int32
export var GL_POLYGON_OFFSET_FILL: Swift.Int32
export var GL_POLYGON_OFFSET_UNITS: Swift.Int32
export var GL_POSITION: Swift.Int32
export var GL_PREVIOUS: Swift.Int32
export var GL_PRIMARY_COLOR: Swift.Int32
export var GL_PRIMITIVE_RESTART_FIXED_INDEX: Swift.Int32
export var GL_PROGRAM_BINARY_FORMATS: Swift.Int32
export var GL_PROGRAM_BINARY_LENGTH: Swift.Int32
export var GL_PROGRAM_BINARY_RETRIEVABLE_HINT: Swift.Int32
export var GL_PROGRAM_OBJECT_EXT: Swift.Int32
export var GL_PROGRAM_PIPELINE_BINDING_EXT: Swift.Int32
export var GL_PROGRAM_PIPELINE_OBJECT_EXT: Swift.Int32
export var GL_PROGRAM_SEPARABLE_EXT: Swift.Int32
export var GL_PROJECTION: Swift.Int32
export var GL_PROJECTION_MATRIX: Swift.Int32
export var GL_PROJECTION_MATRIX_FLOAT_AS_INT_BITS_OES: Swift.Int32
export var GL_PROJECTION_STACK_DEPTH: Swift.Int32
export var GL_QUADRATIC_ATTENUATION: Swift.Int32
export var GL_QUERY_OBJECT_EXT: Swift.Int32
export var GL_QUERY_RESULT: Swift.Int32
export var GL_QUERY_RESULT_AVAILABLE: Swift.Int32
export var GL_QUERY_RESULT_AVAILABLE_EXT: Swift.Int32
export var GL_QUERY_RESULT_EXT: Swift.Int32
export var GL_R11F_G11F_B10F: Swift.Int32
export var GL_R11F_G11F_B10F_APPLE: Swift.Int32
export var GL_R16F: Swift.Int32
export var GL_R16F_EXT: Swift.Int32
export var GL_R16I: Swift.Int32
export var GL_R16UI: Swift.Int32
export var GL_R32F: Swift.Int32
export var GL_R32F_EXT: Swift.Int32
export var GL_R32I: Swift.Int32
export var GL_R32UI: Swift.Int32
export var GL_R8: Swift.Int32
export var GL_R8I: Swift.Int32
export var GL_R8UI: Swift.Int32
export var GL_R8_EXT: Swift.Int32
export var GL_R8_SNORM: Swift.Int32
export var GL_RASTERIZER_DISCARD: Swift.Int32
export var GL_READ_BUFFER: Swift.Int32
export var GL_READ_FRAMEBUFFER: Swift.Int32
export var GL_READ_FRAMEBUFFER_APPLE: Swift.Int32
export var GL_READ_FRAMEBUFFER_BINDING: Swift.Int32
export var GL_READ_FRAMEBUFFER_BINDING_APPLE: Swift.Int32
export var GL_RED: Swift.Int32
export var GL_RED_BITS: Swift.Int32
export var GL_RED_EXT: Swift.Int32
export var GL_RED_INTEGER: Swift.Int32
export var GL_RENDERBUFFER: Swift.Int32
export var GL_RENDERBUFFER_ALPHA_SIZE: Swift.Int32
export var GL_RENDERBUFFER_ALPHA_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_BINDING: Swift.Int32
export var GL_RENDERBUFFER_BINDING_OES: Swift.Int32
export var GL_RENDERBUFFER_BLUE_SIZE: Swift.Int32
export var GL_RENDERBUFFER_BLUE_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_DEPTH_SIZE: Swift.Int32
export var GL_RENDERBUFFER_DEPTH_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_GREEN_SIZE: Swift.Int32
export var GL_RENDERBUFFER_GREEN_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_HEIGHT: Swift.Int32
export var GL_RENDERBUFFER_HEIGHT_OES: Swift.Int32
export var GL_RENDERBUFFER_INTERNAL_FORMAT: Swift.Int32
export var GL_RENDERBUFFER_INTERNAL_FORMAT_OES: Swift.Int32
export var GL_RENDERBUFFER_OES: Swift.Int32
export var GL_RENDERBUFFER_RED_SIZE: Swift.Int32
export var GL_RENDERBUFFER_RED_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_SAMPLES: Swift.Int32
export var GL_RENDERBUFFER_SAMPLES_APPLE: Swift.Int32
export var GL_RENDERBUFFER_STENCIL_SIZE: Swift.Int32
export var GL_RENDERBUFFER_STENCIL_SIZE_OES: Swift.Int32
export var GL_RENDERBUFFER_WIDTH: Swift.Int32
export var GL_RENDERBUFFER_WIDTH_OES: Swift.Int32
export var GL_RENDERER: Swift.Int32
export var GL_REPEAT: Swift.Int32
export var GL_REPLACE: Swift.Int32
export var GL_RESCALE_NORMAL: Swift.Int32
export var GL_RG: Swift.Int32
export var GL_RG16F: Swift.Int32
export var GL_RG16F_EXT: Swift.Int32
export var GL_RG16I: Swift.Int32
export var GL_RG16UI: Swift.Int32
export var GL_RG32F: Swift.Int32
export var GL_RG32F_EXT: Swift.Int32
export var GL_RG32I: Swift.Int32
export var GL_RG32UI: Swift.Int32
export var GL_RG8: Swift.Int32
export var GL_RG8I: Swift.Int32
export var GL_RG8UI: Swift.Int32
export var GL_RG8_EXT: Swift.Int32
export var GL_RG8_SNORM: Swift.Int32
export var GL_RGB: Swift.Int32
export var GL_RGB10_A2: Swift.Int32
export var GL_RGB10_A2UI: Swift.Int32
export var GL_RGB16F: Swift.Int32
export var GL_RGB16F_EXT: Swift.Int32
export var GL_RGB16I: Swift.Int32
export var GL_RGB16UI: Swift.Int32
export var GL_RGB32F: Swift.Int32
export var GL_RGB32F_EXT: Swift.Int32
export var GL_RGB32I: Swift.Int32
export var GL_RGB32UI: Swift.Int32
export var GL_RGB565: Swift.Int32
export var GL_RGB565_OES: Swift.Int32
export var GL_RGB5_A1: Swift.Int32
export var GL_RGB5_A1_OES: Swift.Int32
export var GL_RGB8: Swift.Int32
export var GL_RGB8I: Swift.Int32
export var GL_RGB8UI: Swift.Int32
export var GL_RGB8_OES: Swift.Int32
export var GL_RGB8_SNORM: Swift.Int32
export var GL_RGB9_E5: Swift.Int32
export var GL_RGB9_E5_APPLE: Swift.Int32
export var GL_RGBA: Swift.Int32
export var GL_RGBA16F: Swift.Int32
export var GL_RGBA16F_EXT: Swift.Int32
export var GL_RGBA16I: Swift.Int32
export var GL_RGBA16UI: Swift.Int32
export var GL_RGBA32F: Swift.Int32
export var GL_RGBA32F_EXT: Swift.Int32
export var GL_RGBA32I: Swift.Int32
export var GL_RGBA32UI: Swift.Int32
export var GL_RGBA4: Swift.Int32
export var GL_RGBA4_OES: Swift.Int32
export var GL_RGBA8: Swift.Int32
export var GL_RGBA8I: Swift.Int32
export var GL_RGBA8UI: Swift.Int32
export var GL_RGBA8_OES: Swift.Int32
export var GL_RGBA8_SNORM: Swift.Int32
export var GL_RGBA_INTEGER: Swift.Int32
export var GL_RGB_422_APPLE: Swift.Int32
export var GL_RGB_INTEGER: Swift.Int32
export var GL_RGB_RAW_422_APPLE: Swift.Int32
export var GL_RGB_SCALE: Swift.Int32
export var GL_RG_EXT: Swift.Int32
export var GL_RG_INTEGER: Swift.Int32
export var GL_SAMPLER: Swift.Int32
export var GL_SAMPLER_2D: Swift.Int32
export var GL_SAMPLER_2D_ARRAY: Swift.Int32
export var GL_SAMPLER_2D_ARRAY_SHADOW: Swift.Int32
export var GL_SAMPLER_2D_SHADOW: Swift.Int32
export var GL_SAMPLER_2D_SHADOW_EXT: Swift.Int32
export var GL_SAMPLER_3D: Swift.Int32
export var GL_SAMPLER_BINDING: Swift.Int32
export var GL_SAMPLER_CUBE: Swift.Int32
export var GL_SAMPLER_CUBE_SHADOW: Swift.Int32
export var GL_SAMPLES: Swift.Int32
export var GL_SAMPLE_ALPHA_TO_COVERAGE: Swift.Int32
export var GL_SAMPLE_ALPHA_TO_ONE: Swift.Int32
export var GL_SAMPLE_BUFFERS: Swift.Int32
export var GL_SAMPLE_COVERAGE: Swift.Int32
export var GL_SAMPLE_COVERAGE_INVERT: Swift.Int32
export var GL_SAMPLE_COVERAGE_VALUE: Swift.Int32
export var GL_SCISSOR_BOX: Swift.Int32
export var GL_SCISSOR_TEST: Swift.Int32
export var GL_SEPARATE_ATTRIBS: Swift.Int32
export var GL_SET: Swift.Int32
export var GL_SHADER_BINARY_FORMATS: Swift.Int32
export var GL_SHADER_COMPILER: Swift.Int32
export var GL_SHADER_OBJECT_EXT: Swift.Int32
export var GL_SHADER_SOURCE_LENGTH: Swift.Int32
export var GL_SHADER_TYPE: Swift.Int32
export var GL_SHADE_MODEL: Swift.Int32
export var GL_SHADING_LANGUAGE_VERSION: Swift.Int32
export var GL_SHININESS: Swift.Int32
export var GL_SHORT: Swift.Int32
export var GL_SIGNALED: Swift.Int32
export var GL_SIGNALED_APPLE: Swift.Int32
export var GL_SIGNED_NORMALIZED: Swift.Int32
export var GL_SMOOTH: Swift.Int32
export var GL_SMOOTH_LINE_WIDTH_RANGE: Swift.Int32
export var GL_SMOOTH_POINT_SIZE_RANGE: Swift.Int32
export var GL_SPECULAR: Swift.Int32
export var GL_SPOT_CUTOFF: Swift.Int32
export var GL_SPOT_DIRECTION: Swift.Int32
export var GL_SPOT_EXPONENT: Swift.Int32
export var GL_SRC0_ALPHA: Swift.Int32
export var GL_SRC0_RGB: Swift.Int32
export var GL_SRC1_ALPHA: Swift.Int32
export var GL_SRC1_RGB: Swift.Int32
export var GL_SRC2_ALPHA: Swift.Int32
export var GL_SRC2_RGB: Swift.Int32
export var GL_SRC_ALPHA: Swift.Int32
export var GL_SRC_ALPHA_SATURATE: Swift.Int32
export var GL_SRC_COLOR: Swift.Int32
export var GL_SRGB: Swift.Int32
export var GL_SRGB8: Swift.Int32
export var GL_SRGB8_ALPHA8: Swift.Int32
export var GL_SRGB8_ALPHA8_EXT: Swift.Int32
export var GL_SRGB_ALPHA_EXT: Swift.Int32
export var GL_SRGB_EXT: Swift.Int32
export var GL_STACK_OVERFLOW: Swift.Int32
export var GL_STACK_UNDERFLOW: Swift.Int32
export var GL_STATIC_COPY: Swift.Int32
export var GL_STATIC_DRAW: Swift.Int32
export var GL_STATIC_READ: Swift.Int32
export var GL_STENCIL: Swift.Int32
export var GL_STENCIL_ATTACHMENT: Swift.Int32
export var GL_STENCIL_ATTACHMENT_OES: Swift.Int32
export var GL_STENCIL_BACK_FAIL: Swift.Int32
export var GL_STENCIL_BACK_FUNC: Swift.Int32
export var GL_STENCIL_BACK_PASS_DEPTH_FAIL: Swift.Int32
export var GL_STENCIL_BACK_PASS_DEPTH_PASS: Swift.Int32
export var GL_STENCIL_BACK_REF: Swift.Int32
export var GL_STENCIL_BACK_VALUE_MASK: Swift.Int32
export var GL_STENCIL_BACK_WRITEMASK: Swift.Int32
export var GL_STENCIL_BITS: Swift.Int32
export var GL_STENCIL_BUFFER_BIT: Swift.Int32
export var GL_STENCIL_CLEAR_VALUE: Swift.Int32
export var GL_STENCIL_EXT: Swift.Int32
export var GL_STENCIL_FAIL: Swift.Int32
export var GL_STENCIL_FUNC: Swift.Int32
export var GL_STENCIL_INDEX8: Swift.Int32
export var GL_STENCIL_INDEX8_OES: Swift.Int32
export var GL_STENCIL_PASS_DEPTH_FAIL: Swift.Int32
export var GL_STENCIL_PASS_DEPTH_PASS: Swift.Int32
export var GL_STENCIL_REF: Swift.Int32
export var GL_STENCIL_TEST: Swift.Int32
export var GL_STENCIL_VALUE_MASK: Swift.Int32
export var GL_STENCIL_WRITEMASK: Swift.Int32
export var GL_STREAM_COPY: Swift.Int32
export var GL_STREAM_DRAW: Swift.Int32
export var GL_STREAM_READ: Swift.Int32
export var GL_SUBPIXEL_BITS: Swift.Int32
export var GL_SUBTRACT: Swift.Int32
export var GL_SYNC_CONDITION: Swift.Int32
export var GL_SYNC_CONDITION_APPLE: Swift.Int32
export var GL_SYNC_FENCE: Swift.Int32
export var GL_SYNC_FENCE_APPLE: Swift.Int32
export var GL_SYNC_FLAGS: Swift.Int32
export var GL_SYNC_FLAGS_APPLE: Swift.Int32
export var GL_SYNC_FLUSH_COMMANDS_BIT: Swift.Int32
export var GL_SYNC_FLUSH_COMMANDS_BIT_APPLE: Swift.Int32
export var GL_SYNC_GPU_COMMANDS_COMPLETE: Swift.Int32
export var GL_SYNC_GPU_COMMANDS_COMPLETE_APPLE: Swift.Int32
export var GL_SYNC_OBJECT_APPLE: Swift.Int32
export var GL_SYNC_STATUS: Swift.Int32
export var GL_SYNC_STATUS_APPLE: Swift.Int32
export var GL_TEXTURE: Swift.Int32
export var GL_TEXTURE0: Swift.Int32
export var GL_TEXTURE1: Swift.Int32
export var GL_TEXTURE10: Swift.Int32
export var GL_TEXTURE11: Swift.Int32
export var GL_TEXTURE12: Swift.Int32
export var GL_TEXTURE13: Swift.Int32
export var GL_TEXTURE14: Swift.Int32
export var GL_TEXTURE15: Swift.Int32
export var GL_TEXTURE16: Swift.Int32
export var GL_TEXTURE17: Swift.Int32
export var GL_TEXTURE18: Swift.Int32
export var GL_TEXTURE19: Swift.Int32
export var GL_TEXTURE2: Swift.Int32
export var GL_TEXTURE20: Swift.Int32
export var GL_TEXTURE21: Swift.Int32
export var GL_TEXTURE22: Swift.Int32
export var GL_TEXTURE23: Swift.Int32
export var GL_TEXTURE24: Swift.Int32
export var GL_TEXTURE25: Swift.Int32
export var GL_TEXTURE26: Swift.Int32
export var GL_TEXTURE27: Swift.Int32
export var GL_TEXTURE28: Swift.Int32
export var GL_TEXTURE29: Swift.Int32
export var GL_TEXTURE3: Swift.Int32
export var GL_TEXTURE30: Swift.Int32
export var GL_TEXTURE31: Swift.Int32
export var GL_TEXTURE4: Swift.Int32
export var GL_TEXTURE5: Swift.Int32
export var GL_TEXTURE6: Swift.Int32
export var GL_TEXTURE7: Swift.Int32
export var GL_TEXTURE8: Swift.Int32
export var GL_TEXTURE9: Swift.Int32
export var GL_TEXTURE_2D: Swift.Int32
export var GL_TEXTURE_2D_ARRAY: Swift.Int32
export var GL_TEXTURE_3D: Swift.Int32
export var GL_TEXTURE_BASE_LEVEL: Swift.Int32
export var GL_TEXTURE_BINDING_2D: Swift.Int32
export var GL_TEXTURE_BINDING_2D_ARRAY: Swift.Int32
export var GL_TEXTURE_BINDING_3D: Swift.Int32
export var GL_TEXTURE_BINDING_CUBE_MAP: Swift.Int32
export var GL_TEXTURE_COMPARE_FUNC: Swift.Int32
export var GL_TEXTURE_COMPARE_FUNC_EXT: Swift.Int32
export var GL_TEXTURE_COMPARE_MODE: Swift.Int32
export var GL_TEXTURE_COMPARE_MODE_EXT: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY_POINTER: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY_SIZE: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY_STRIDE: Swift.Int32
export var GL_TEXTURE_COORD_ARRAY_TYPE: Swift.Int32
export var GL_TEXTURE_CROP_RECT_OES: Swift.Int32
export var GL_TEXTURE_CUBE_MAP: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_NEGATIVE_X: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_NEGATIVE_Y: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_NEGATIVE_Z: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_POSITIVE_X: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_POSITIVE_Y: Swift.Int32
export var GL_TEXTURE_CUBE_MAP_POSITIVE_Z: Swift.Int32
export var GL_TEXTURE_ENV: Swift.Int32
export var GL_TEXTURE_ENV_COLOR: Swift.Int32
export var GL_TEXTURE_ENV_MODE: Swift.Int32
export var GL_TEXTURE_FILTER_CONTROL_EXT: Swift.Int32
export var GL_TEXTURE_IMMUTABLE_FORMAT: Swift.Int32
export var GL_TEXTURE_IMMUTABLE_FORMAT_EXT: Swift.Int32
export var GL_TEXTURE_IMMUTABLE_LEVELS: Swift.Int32
export var GL_TEXTURE_LOD_BIAS_EXT: Swift.Int32
export var GL_TEXTURE_MAG_FILTER: Swift.Int32
export var GL_TEXTURE_MATRIX: Swift.Int32
export var GL_TEXTURE_MATRIX_FLOAT_AS_INT_BITS_OES: Swift.Int32
export var GL_TEXTURE_MAX_ANISOTROPY_EXT: Swift.Int32
export var GL_TEXTURE_MAX_LEVEL: Swift.Int32
export var GL_TEXTURE_MAX_LEVEL_APPLE: Swift.Int32
export var GL_TEXTURE_MAX_LOD: Swift.Int32
export var GL_TEXTURE_MIN_FILTER: Swift.Int32
export var GL_TEXTURE_MIN_LOD: Swift.Int32
export var GL_TEXTURE_STACK_DEPTH: Swift.Int32
export var GL_TEXTURE_SWIZZLE_A: Swift.Int32
export var GL_TEXTURE_SWIZZLE_B: Swift.Int32
export var GL_TEXTURE_SWIZZLE_G: Swift.Int32
export var GL_TEXTURE_SWIZZLE_R: Swift.Int32
export var GL_TEXTURE_WRAP_R: Swift.Int32
export var GL_TEXTURE_WRAP_S: Swift.Int32
export var GL_TEXTURE_WRAP_T: Swift.Int32
export var GL_TIMEOUT_EXPIRED: Swift.Int32
export var GL_TIMEOUT_EXPIRED_APPLE: Swift.Int32
export var GL_TIMEOUT_IGNORED: Swift.UInt64
export var GL_TIMEOUT_IGNORED_APPLE: Swift.UInt64
export var GL_TRANSFORM_FEEDBACK: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_ACTIVE: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BINDING: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BUFFER: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BUFFER_BINDING: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BUFFER_MODE: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BUFFER_SIZE: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_BUFFER_START: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_PAUSED: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_PRIMITIVES_WRITTEN: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_VARYINGS: Swift.Int32
export var GL_TRANSFORM_FEEDBACK_VARYING_MAX_LENGTH: Swift.Int32
export var GL_TRIANGLES: Swift.Int32
export var GL_TRIANGLE_FAN: Swift.Int32
export var GL_TRIANGLE_STRIP: Swift.Int32
export var GL_TRUE: Swift.Int32
export var GL_UNIFORM_ARRAY_STRIDE: Swift.Int32
export var GL_UNIFORM_BLOCK_ACTIVE_UNIFORMS: Swift.Int32
export var GL_UNIFORM_BLOCK_ACTIVE_UNIFORM_INDICES: Swift.Int32
export var GL_UNIFORM_BLOCK_BINDING: Swift.Int32
export var GL_UNIFORM_BLOCK_DATA_SIZE: Swift.Int32
export var GL_UNIFORM_BLOCK_INDEX: Swift.Int32
export var GL_UNIFORM_BLOCK_NAME_LENGTH: Swift.Int32
export var GL_UNIFORM_BLOCK_REFERENCED_BY_FRAGMENT_SHADER: Swift.Int32
export var GL_UNIFORM_BLOCK_REFERENCED_BY_VERTEX_SHADER: Swift.Int32
export var GL_UNIFORM_BUFFER: Swift.Int32
export var GL_UNIFORM_BUFFER_BINDING: Swift.Int32
export var GL_UNIFORM_BUFFER_OFFSET_ALIGNMENT: Swift.Int32
export var GL_UNIFORM_BUFFER_SIZE: Swift.Int32
export var GL_UNIFORM_BUFFER_START: Swift.Int32
export var GL_UNIFORM_IS_ROW_MAJOR: Swift.Int32
export var GL_UNIFORM_MATRIX_STRIDE: Swift.Int32
export var GL_UNIFORM_NAME_LENGTH: Swift.Int32
export var GL_UNIFORM_OFFSET: Swift.Int32
export var GL_UNIFORM_SIZE: Swift.Int32
export var GL_UNIFORM_TYPE: Swift.Int32
export var GL_UNPACK_ALIGNMENT: Swift.Int32
export var GL_UNPACK_IMAGE_HEIGHT: Swift.Int32
export var GL_UNPACK_ROW_LENGTH: Swift.Int32
export var GL_UNPACK_SKIP_IMAGES: Swift.Int32
export var GL_UNPACK_SKIP_PIXELS: Swift.Int32
export var GL_UNPACK_SKIP_ROWS: Swift.Int32
export var GL_UNSIGNALED: Swift.Int32
export var GL_UNSIGNALED_APPLE: Swift.Int32
export var GL_UNSIGNED_BYTE: Swift.Int32
export var GL_UNSIGNED_INT: Swift.Int32
export var GL_UNSIGNED_INT_10F_11F_11F_REV: Swift.Int32
export var GL_UNSIGNED_INT_10F_11F_11F_REV_APPLE: Swift.Int32
export var GL_UNSIGNED_INT_24_8: Swift.Int32
export var GL_UNSIGNED_INT_24_8_OES: Swift.Int32
export var GL_UNSIGNED_INT_2_10_10_10_REV: Swift.Int32
export var GL_UNSIGNED_INT_5_9_9_9_REV: Swift.Int32
export var GL_UNSIGNED_INT_5_9_9_9_REV_APPLE: Swift.Int32
export var GL_UNSIGNED_INT_OES: Swift.Int32
export var GL_UNSIGNED_INT_SAMPLER_2D: Swift.Int32
export var GL_UNSIGNED_INT_SAMPLER_2D_ARRAY: Swift.Int32
export var GL_UNSIGNED_INT_SAMPLER_3D: Swift.Int32
export var GL_UNSIGNED_INT_SAMPLER_CUBE: Swift.Int32
export var GL_UNSIGNED_INT_VEC2: Swift.Int32
export var GL_UNSIGNED_INT_VEC3: Swift.Int32
export var GL_UNSIGNED_INT_VEC4: Swift.Int32
export var GL_UNSIGNED_NORMALIZED: Swift.Int32
export var GL_UNSIGNED_NORMALIZED_EXT: Swift.Int32
export var GL_UNSIGNED_SHORT: Swift.Int32
export var GL_UNSIGNED_SHORT_1_5_5_5_REV: Swift.Int32
export var GL_UNSIGNED_SHORT_1_5_5_5_REV_EXT: Swift.Int32
export var GL_UNSIGNED_SHORT_4_4_4_4: Swift.Int32
export var GL_UNSIGNED_SHORT_4_4_4_4_REV: Swift.Int32
export var GL_UNSIGNED_SHORT_4_4_4_4_REV_EXT: Swift.Int32
export var GL_UNSIGNED_SHORT_4_4_4_4_REV_IMG: Swift.Int32
export var GL_UNSIGNED_SHORT_5_5_5_1: Swift.Int32
export var GL_UNSIGNED_SHORT_5_6_5: Swift.Int32
export var GL_UNSIGNED_SHORT_8_8_APPLE: Swift.Int32
export var GL_UNSIGNED_SHORT_8_8_REV_APPLE: Swift.Int32
export var GL_VALIDATE_STATUS: Swift.Int32
export var GL_VENDOR: Swift.Int32
export var GL_VERSION: Swift.Int32
export var GL_VERSION_ES_CL_1_0: Swift.Int32
export var GL_VERSION_ES_CL_1_1: Swift.Int32
export var GL_VERSION_ES_CM_1_0: Swift.Int32
export var GL_VERSION_ES_CM_1_1: Swift.Int32
export var GL_VERTEX_ARRAY: Swift.Int32
export var GL_VERTEX_ARRAY_BINDING: Swift.Int32
export var GL_VERTEX_ARRAY_BINDING_OES: Swift.Int32
export var GL_VERTEX_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_VERTEX_ARRAY_OBJECT_EXT: Swift.Int32
export var GL_VERTEX_ARRAY_POINTER: Swift.Int32
export var GL_VERTEX_ARRAY_SIZE: Swift.Int32
export var GL_VERTEX_ARRAY_STRIDE: Swift.Int32
export var GL_VERTEX_ARRAY_TYPE: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_BUFFER_BINDING: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_DIVISOR: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_DIVISOR_EXT: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_ENABLED: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_INTEGER: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_NORMALIZED: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_POINTER: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_SIZE: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_STRIDE: Swift.Int32
export var GL_VERTEX_ATTRIB_ARRAY_TYPE: Swift.Int32
export var GL_VERTEX_SHADER: Swift.Int32
export var GL_VERTEX_SHADER_BIT_EXT: Swift.Int32
export var GL_VIEWPORT: Swift.Int32
export var GL_WAIT_FAILED: Swift.Int32
export var GL_WAIT_FAILED_APPLE: Swift.Int32
export var GL_WEIGHT_ARRAY_BUFFER_BINDING_OES: Swift.Int32
export var GL_WEIGHT_ARRAY_OES: Swift.Int32
export var GL_WEIGHT_ARRAY_POINTER_OES: Swift.Int32
export var GL_WEIGHT_ARRAY_SIZE_OES: Swift.Int32
export var GL_WEIGHT_ARRAY_STRIDE_OES: Swift.Int32
export var GL_WEIGHT_ARRAY_TYPE_OES: Swift.Int32
export var GL_WRITE_ONLY_OES: Swift.Int32
export var GL_XOR: Swift.Int32
export var GL_ZERO: Swift.Int32