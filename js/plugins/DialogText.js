/*:
 * @target MZ
 * @plugindesc Plays a looping typewriter sound while text is displayed, stopping as soon as the text finishes rendering. 
 * @author BitQuest Studio
 *
 * @param Typewriter BGS
 * @type file
 * @dir audio/bgs/
 * @require 1
 * @desc The BGS file to play while text is showing.
 * @default Cursor2
 *
 * @param Volume
 * @type number
 * @min 0
 * @max 100
 * @desc The volume of the BGS.
 * @default 70
 *
 * @param Pitch
 * @type number
 * @min 50
 * @max 150
 * @desc The pitch of the BGS.
 * @default 100
 *
 * @param Pan
 * @type number
 * @min -100
 * @max 100
 * @desc The pan of the BGS (-100 = left, 100 = right).
 * @default 0
 *
 * @help
 * This plugin plays a looping BGS while a message window is rendering text.
 *
 * Place your chosen BGS file in the project's audio/bgs folder.
 */

(() => {
    const parameters = PluginManager.parameters(document.currentScript.src.match(/([^/]+)\.js$/)[1]);

    const TYPEWRITER_BGS = {
        name: String(parameters["Typewriter BGS"] || "Cursor2"),
        volume: Number(parameters["Volume"] || 70),
        pitch: Number(parameters["Pitch"] || 100),
        pan: Number(parameters["Pan"] || 0),
    };

    let typewriterActive = false;

    // Start when message begins
    const _Window_Message_startMessage = Window_Message.prototype.startMessage;
    Window_Message.prototype.startMessage = function() {
        _Window_Message_startMessage.call(this);
        if (TYPEWRITER_BGS.name) {
            AudioManager.playBgs(TYPEWRITER_BGS);
            typewriterActive = true;
        }
    };

    // Stop when the last character is rendered
    const _Window_Message_onEndOfText = Window_Message.prototype.onEndOfText;
    Window_Message.prototype.onEndOfText = function() {
        _Window_Message_onEndOfText.call(this);
        if (typewriterActive) {
            AudioManager.stopBgs();
            typewriterActive = false;
        }
    };

    // Safety: stop if terminated early
    const _Window_Message_terminateMessage = Window_Message.prototype.terminateMessage;
    Window_Message.prototype.terminateMessage = function() {
        _Window_Message_terminateMessage.call(this);
        if (typewriterActive) {
            AudioManager.stopBgs();
            typewriterActive = false;
        }
    };
})();
