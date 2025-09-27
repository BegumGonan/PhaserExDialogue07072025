console.log(Phaser);
import { createDialogueEngine } from "./dialogue.js";

var script = `"Meow!"
"Meow meow meow meow, meow meow..."
"Meow? Meow meow meow meow meow. Meow meow meow"
+ Meow meow meow meow. ->angry
+ Meow meow meow meow... Meow meow? ->normal
===normal===
"Meow, meow meow meow meow meow. Meow meow meow meow, meow meow meow."
"Meow... Meow meow meow meow."
+ Meow? Meow meow meow meow! ->happy
+ Meow. ->angry
===happy===
"MEOW! Meow meow meow."
"Meow meow! Mrrr mrrr mrrr mrrr..." ->end
===angry===
"MEOW?! Meow meow meow meow!"
"Hhhhhhhhhh!" ->end
===end===
END`

var config = {
    type:Phaser.AUTO,
    width: 600,
    height: 800,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

var game = new Phaser.Game(config);
var numButton = 0 
var nextChapterButton= undefined;
var nextChapterButton2= undefined;


function preload(){
    this.load.image('background', 'assets/CatPackFree/background.png')
    this.load.spritesheet('CatTopStart', 'assets/CatPackFree/CatTopStart.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatTopSpeak', 'assets/CatPackFree/CatTopSpeak.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatTopAngrySpeak', 'assets/CatPackFree/CatTopAngrySpeak.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatTopAngry', 'assets/CatPackFree/CatTopAngry.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatTopHappy', 'assets/CatPackFree/CatTopHappy.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatTopHappySpeak', 'assets/CatPackFree/CatTopHappySpeak.png', {frameWidth: 512, frameHeight: 512})
    this.load.image('button', 'assets/Sprites/Button.png')
    this.load.image('speakingarea', 'assets/Sprites/1.png')
    this.load.spritesheet('CatBottomStart', 'assets/CatPackFree/CatBottomStart.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatBottomSpeak', 'assets/CatPackFree/CatBottomSpeak.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatBottomAngrySpeak', 'assets/CatPackFree/CatBottomAngrySpeak.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatBottomAngry', 'assets/CatPackFree/CatBottomAngry.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatBottomHappy', 'assets/CatPackFree/CatBottomHappy.png', {frameWidth: 512, frameHeight: 512})
    this.load.spritesheet('CatBottomHappySpeak', 'assets/CatPackFree/CatBottomHappySpeak.png', {frameWidth: 512, frameHeight: 512})
}

function create(){
    this.add.image(300, 300, 'background').setScale(3.4)
    this.add.image(395, 550, 'speakingarea')
    this.anims.create({
        key: 'cat',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatTopStart", {start: 3, end: 5}),
        repeat: -1
    });
    var topCatIdle = this.add.sprite(140, 350, "CatTopStart");
    topCatIdle.setScale(0.2)
    topCatIdle.play("cat")

    this.anims.create({
        key: 'CatTopAngrySpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatTopAngrySpeak", {start: 3, end: 5}),
        repeat: 7
    });

    this.anims.create({
        key: 'CatTopAngry',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers('CatTopAngry', {start: 3, end: 5}),
        repeat: -1
    })

    this.anims.create({
        key: 'CatTopSpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatTopSpeak", {start: 3, end: 5}),
        repeat: 7
    });

    this.anims.create({
        key: 'CatTopHappySpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatTopHappySpeak", {start: 3, end: 5}),
        repeat: 7
    });

    this.anims.create({
        key: 'CatTopHappy',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatTopHappy", {start: 3, end: 5}),
        repeat: -1
    });
    
    this.anims.create({
        key: 'catWait',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomStart", {start: 3, end: 5}),
        repeat: -1
    });
    var catidleWait = this.add.sprite(150, 730, "CatBottomStart");
    catidleWait.play("catWait")

    this.anims.create({
        key: 'CatBottomSpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomSpeak", {start: 3, end: 5}),
        repeat: 7
    });
    
    this.anims.create({
        key: 'CatBottomAngry',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomAngry", {start: 3, end: 5}),
        repeat: -1
    });

    this.anims.create({
        key: 'CatBottomAngrySpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomAngrySpeak", {start: 3, end: 5}),
        repeat: 7
    });

    this.anims.create({
        key: 'CatBottomHappySpeak',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomHappySpeak", {start: 3, end: 5}),
        repeat: 7
    });

    this.anims.create({
        key: 'CatBottomHappy',
        frameRate: 5,
        frames: this.anims.generateFrameNumbers("CatBottomHappy", {start: 3, end: 5}),
        repeat: 7
    });

    const button = this.add.image(400, 695, 'button').setScale(0.9).setInteractive();
    const button2 = this.add.image(400,762, 'button').setScale(0.9).setInteractive();

    button.on('pointerdown', () => {
        paneltext.text = ""  

        button.setScale(0.8)
        emotions(nextChapterButton)
        dialogue.goTo(nextChapterButton);
    })

    button.on('pointerup', () => {
        button.setScale(0.9)
        numButton = 0
    })

    button2.on('pointerdown', () => {
        paneltext.text = ""

        button2.setScale(0.8)
        emotions(nextChapterButton2)
        dialogue.goTo(nextChapterButton2);
    })

    button2.on('pointerup', () => {
        button2.setScale(0.9)
        numButton = 0
    })

    function emotions(nextChapter) {
        console.log(nextChapter);
        if (nextChapter == "angry") {
            catidleWait.play("CatBottomAngrySpeak").chain("CatBottomAngry")
            topCatIdle.play("CatTopAngrySpeak").chain("CatTopAngry")
        }else if (nextChapter == "normal") {
            topCatIdle.play("CatTopSpeak").chain("cat")
            catidleWait.play("CatBottomSpeak").chain("catWait")
        }else{
            catidleWait.play("CatBottomHappySpeak").chain("CatBottomHappy")
            topCatIdle.play("CatTopHappySpeak").chain("CatTopHappy")
        }
    }

    function displayMessage(data){
        console.log(data);
        paneltext.text += data.m + "\n"   
    }

    function displayQuestion(data){
        console.log(data);
        if (numButton == 0){
            repA.text = data.q
            numButton += 1
            nextChapterButton = data.go
        } else {
            repB.text = data.q
            nextChapterButton2 = data.go
        }
    }

    var paneltext = this.add.text(240, 480, '', { fontFamily: 'Georgia, "Goudy Bookletter 1911", Times, serif', wordWrap: {width: 330}});
    var repA = this.add.text(254, 680, '', { fontFamily: 'Georgia, "Goudy Bookletter 1911", Times, serif', wordWrap: {width: 320}});
    var repB = this.add.text(254, 748, '', { fontFamily: 'Georgia, "Goudy Bookletter 1911", Times, serif', wordWrap: {width: 320} });

    var dialogue = createDialogueEngine(script, displayMessage, displayQuestion)
    dialogue.start()
}

function update(){

}