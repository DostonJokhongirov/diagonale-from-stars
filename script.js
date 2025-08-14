let num = ''

let ent = +prompt("Enter a nuber then look the konsole")
let ent2 = ent
let ext = ''

for (let i = 1; i <= ent; i++) {
    for (let j = 1; j <= ent; j++) {
        if (i == j && i > 1 && i < ent) {
            num += '*'
        }else if (i != j && i > 1 && i != ent) {
           num += '  '
        }
        if (i != j && j == ent2 && j < ent && i != ent) {
            num += '*'
        }else num += ' '
        if ((i == 1 && j != ent) || j == ent && i != ent) {
            num += '* '
        }
        if (i == ent) {
            num += '* '
        }
    }
    ent2-- 
    if (i == 1 || i == ent) {
        ext = ''
    }else ext = '*'
    console.log(`${ext}${num}`);
    num = ''
}

