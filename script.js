/* Create a business name genarator by combining list of adjectives 
ans shop name another word 

adjectives:
1. Crazy
2. Amazing
3. Fire

Shop name:
1.Engine
2.Foods
3.Garments

Another name:
 1.bros
 2.Limited
 3.Hub */

console.log("Business Names")

function businessnamegenerator() {
    const adjectives = ["Crazy", "Amazing", "Fire", "Tommy"];
    const nouns = ["Engine", "Foods", "Garments" , "Shelby"];
    const suffixes = ["bros.", "Limited.", "Hub"];

    const randomadjectives = adjectives[Math.floor(Math.random() * adjectives.length)]
    const randomnouns = nouns[Math.floor(Math.random() * nouns.length)]
    const randomsuffixes = suffixes[Math.floor(Math.random() * suffixes.length)]

    return `${randomadjectives} ${randomnouns} ${randomsuffixes}`
  }

console.log(businessnamegenerator())