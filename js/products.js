// id, name, category, season months, minimum order
const PRODUCTS=`apple,Apple,Pome,8-12 1-3,1
orange,Orange,Citrus,11-12 1-3,5
pomegranate,Pomegranate,Exotic,9-12 1-2,5
grapes,Green Grapes,Berries,1-4,5
black-grapes,Black Grapes,Berries,1-4,5
mango,Mango,Tropical,4-8,5
banana,Banana,Tropical,1-12,10
strawberry,Strawberry,Berries,12 1-3,2
kiwi,Kiwi,Exotic,10-12 1-3,2
avocado,Avocado,Exotic,7-10,2
watermelon,Watermelon,Melons,3-7,10
custard-apple,Custard Apple,Tropical,9-12,5
pineapple,Pineapple,Tropical,1-12,5
lemon,Lemon,Citrus,1-12,5
lime,Sweet Lime,Citrus,7-12,5
cherry,Cherry,Berries,5-7,2
blueberry,Blueberry,Berries,5-8,1
peach,Peach,Stone fruit,4-7,3
pear,Pear,Pome,7-10,5
guava,Guava,Tropical,8-12 1-2,5
amla,Amla,Berries,10-12 1-2,2
litchi,Litchi,Tropical,5-6,2
muskmelon,Muskmelon,Melons,3-6,5`.split("\n").map(l=>{const[id,name,cat,s,min]=l.split(",");const season=s.split(" ").flatMap(r=>{const[a,b=a]=r.split("-").map(Number);return Array.from({length:b-a+1},(_,i)=>a+i)});return{id,name,cat,season,min:+min,img:`images/${id}.jpg`}});
