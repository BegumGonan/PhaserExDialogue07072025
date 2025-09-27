// var text = "Hey!";

// function toObject(textToConvert) {
//     var obj = {
//         m: textToConvert
//     }
//     return obj
// }

// var result1 = toObject(text)
// console.log(result1);

////

// var text2 = "+ How are you? ->watch"

// function toQuestion(textToConvert){
//     var splitedTxt = textToConvert.split("->");
//     var question = splitedTxt[0].substring(2);
//     var obj = {q: question, go: splitedTxt[1]}
//     return obj;
// }

// var result2 = toQuestion(text2);
// console.log(result2);

////

// var text3 = "===watch==="

// function toScene(textToConvert){
//     var scene = textToConvert.replace("===", "").replace("===","");
//     return {s: scene}
// }

// var result3 = toScene(text3);
// console.log(result3);

////

var script = `"Hey!"
"It’s a watch."
+ A watch? ->watch
+ What is it for? ->forWhat
===watch===
"Yeah, it’s a watch. It tells the time."
"My father gave it to me. Went through hell and back with him"
+ What is it for? ->forWhat
+ can I have it? ->give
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

function textToList(textToConvert){
    var listOfItems = textToConvert.split("\n")

    var replaced = listOfItems.map(item => {
        if(item[0] == '='){
            return {s: item.replace("===", "").replace("===","")};
        }else if(item[0] == '+'){
            var splitedTxt = item.split("->");
            var question = splitedTxt[0].substring(2);
            var obj = {q: question, go: splitedTxt[1]}
            return obj;
        }else{
            var splitedTxt = item.split("->");
            return {m: splitedTxt[0], go: splitedTxt[1]}
        }
    })
    return replaced
}

var result4 = textToList(script)

function read(story, index) {
    for (let i = index ; i < story.length -1; i++){
        console.log(story[i])
    }
}

read(result4, 5)

////

