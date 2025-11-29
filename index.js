
const example = `<pre>
###### #    #   ##   #    # #####  #      ######
#       #  #   #  #  ##  ## #    # #      #      
#####    ##   #    # # ## # #    # #      ##### 
#        ##   ###### #    # #####  #      #      
#       #  #  #    # #    # #      #      #      
###### #    # #    # #    # #      ###### ######
</pre>
`;


const hearts = `<pre>
...-++-...-+-....
.:%****#%#****%..
.%*************%.
.%*************%.
..%***********%..
....%*******%....
.....-%***%......
.......:#:.......
</pre>`;


const spades = `<pre>
......=%=......
....#%%%%%#....
..#%%%%%%%%%#..
.%%%%%%%%%%%%%.
.%%%%%%%%%%%%%.
.\\%%^%%%%%^%%/.
......*%*......
.....%%%%%.....
</pre>`;



const clubs =`<pre>
.....%%%%%.....
....%%%%%%%....
....:%%%%%:....
.=%%%%%%%%%%%=.
.%%%%%%%%%%%%%.
.*%%%%%%%%%%%*.
......*%*......
.....%%%%%.....
</pre>`;



const diamonds = `<pre>
....#==#===#==#...
..#....#...#...#..
.#====#=====#===#:
...#...#...#...#..
.....#..#.#..#....
.......*=_=*......
</pre>`;




const cherry = `<pre>
.........-%-.......
........%.%........
.......%..*:.......
.....;%....%;......
...%===%-..%===%...
..%*****%:%*****%..
..%*****%.%*****%..
..:%===%...%===%...
</pre>`




const seven = `<pre>
.%********##.
.%*%+#%%**%..
.....:@**@...
....:%**%:...
....%***%....
...%***#+....
</pre>`;





const coctail = `<pre>
..........#=..
.=%......@:.%:
...%****@**%..
....-%*@*%:...
......%%%.....
.......%......
.......%......
....===%===...
</pre>`;


document.getElementById("roll").addEventListener("click", () => {
    alert("rolling");
    randomStrictNumber();

    // document.getElementById("slot_1").innerHTML = example;
    // alert("textcontent");

    const slot_1 = document.getElementById("slot_1");

    const slot_2 = document.getElementById("slot_2");

    const slot_3 = document.getElementById("slot_3");

    const slots = [slot_1, slot_2, slot_3];

    slots.forEach((s) => {          
        randnum = randomStrictNumber();
        
        let slotValue = randomStrictNumber();
        s.dataset.value = slotValue;
        
        alert("Slot " + s.id + " value: " + slotValue);

        if (slotValue == 1) 
        { 
            s.innerHTML = hearts;
            //alert("found match");
        }
        else if (slotValue == 2)
        {
            s.innerHTML = spades;
        }
        else if (slotValue == 3)
        {
            s.innerHTML = clubs;
        }
        else if (slotValue == 4)
        {
            s.innerHTML = diamonds;
        }
        else if (slotValue == 5)
        {
            s.innerHTML = cherry;
        }
        else if (slotValue == 6)
        {
            s.innerHTML = seven;
        }
        else if (slotValue == 7)
        {
            s.innerHTML = coctail;
        }
    });

    const value1 = document.getElementById("slot_1").dataset.value;
    const value2 = document.getElementById("slot_2").dataset.value;
    const value3 = document.getElementById("slot_3").dataset.value;

    if (value1 === value3 && value1 === value2 && value2 === value3) 
    {
        alert("JACKPOT! Three " + getSymbolName(value1) + "!");
    } 
    else if (value1 === value2 || value2 === value3 || value1 === value3) 
    {
        // Optional: Check for two matches
        alert("Two matching symbols!");
    } 
    else 
    {
        alert("Try again!");
    }

});

function randomStrictNumber() {
    const min = 1;
    const max = 7;
    let mazen = Math.floor(Math.random() * (max - min + 1)) + min;
    return mazen;
}






