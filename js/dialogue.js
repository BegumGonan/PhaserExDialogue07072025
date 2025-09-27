var script = `"Hey!"
"It’s a watch."
+ A watch? ->watch
+ What is it for? ->forWhat
===watch===
"Yeah, it’s a watch. It tells the time."
"My father gave it to me. Went through hell and back with him"
+ What is it for? ->forWhat
+ Can I have it? ->give
+ It's not very usefull. ->angry
===forWhat===
"It tells time."
"When to eat, sleep, wake up, work." ->end
===give===
"Sure, take it"
"I cannot tell the time now" ->end
===angry===
"You are very rude"
"Go Away" ->end
===end===
END`


export var createDialogueEngine = function(script, displayMessage, displayQuestion){
    var self = {};
    var storyItems;

    ////PREPARATION////
    
    //Transcrire le script en une liste
    var scriptAsList = scriptToList(script);

    function scriptToList(script){
        return script.split('\n')
    };

    //Transposer la liste de textes en objets
    function toObject(scriptAsList){
        var listOfObjects= [];

        for (let i = 0; i < scriptAsList.length; i++) {
            if (scriptAsList[i][0] == "="){ //if is a scene
                var formatedText = scriptAsList[i].replace("===", "").replace("===", "");
                listOfObjects.push({s: formatedText});
            }else if(scriptAsList[i][0] == "+"){ //if question
                var splitedQuestion = scriptAsList[i].split('->');
                var formatedQuestion = splitedQuestion[0].substring(1).trim();
                listOfObjects.push({q: formatedQuestion, go: splitedQuestion[1]});
            }else{ //if message
                var splitedMessage = scriptAsList[i].split('->');
                listOfObjects.push({m: splitedMessage[0], go: splitedMessage[1]});
            }
        }
        return listOfObjects;
    }
    storyItems = toObject(scriptAsList)

    ////TRAITEMENT////
    
    function readStory(storyItems, anchor){
        let i = 0;

        if (anchor) {
            i = anchor
        }
        
        // for (; i < storyItems.length; i++) {
            if (storyItems[i].m){
                if (displayMessage) {
                    displayMessage(storyItems[i]);
                }
                if (storyItems[i].go) {
                    goTo(storyItems[i].go)
                }

                setTimeout(() => {
                    readStory(storyItems, i+1);
                }, 800);

            }else if(storyItems[i].q){
                if(displayQuestion){
                    displayQuestion(storyItems[i], self);
                }
                setTimeout(() => {
                    readStory(storyItems, i+1);
                }, 800);
            }else if(storyItems[i].s){
                return 'Waiting for choice'
            }
        // }
    }

    function start(){
        readStory(storyItems);
    }

    function goTo(anchor){
        let i = 0

        if(anchor){
            while(i < storyItems.length && !(storyItems[i].s == anchor)){
                i++;
            }
            i++;
        }

        readStory(storyItems, i);
    }

    self.start = start;
    self.goTo = goTo;
    return self;
}

function displayMessage(data){
    var domElement = document.createElement("div");
    domElement.innerHTML = data.m;
    document.body.appendChild(domElement);
}

var currentButtons = [];

function displayQuestion(data, currentDialogue){
    var domElement = document.createElement("button");
    domElement.innerHTML = data.q;
    domElement.style.backgroundColor = 'cornflowerBlue';
    domElement.style.display = 'block';
    domElement.style.margin = '2px';
    document.body.appendChild(domElement);
    currentButtons.push(domElement);

    function triggerButton(event){
        for (let i = 0; i < currentButtons.length; i++) {
            if (currentButtons[i] !== event.target){
                currentButtons[i].style.display = 'none'
            }else{
                currentButtons[i].disabled = true;
            }
        }
        currentButtons = []
        currentDialogue.goTo(data.go);
    }

    domElement.addEventListener("click", triggerButton);
}


// var dialogue = createDialogueEngine(script, displayMessage, displayQuestion);
// dialogue.start();