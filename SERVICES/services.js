import { dataBase } from "../DB/db.js";

function createReport(weapons, text, id, terroristName = "muhammad-unknown last name") {
    let report = {
        id: id,
        terroristName: terroristName,
        weapons: weapons,
        text: text
    }
    if (typeof id == 'string') {
        report.id = id
    } else {
        throw new Error('id not string')
    }
    if (typeof terroristName == 'string') {
        report.terroristName = terroristName
    }
    else {
        throw new Error("terrorist name cannot be upload")
    }
    if (Array.isArray(weapons)) {
        report.weapons = weapons
    } else { throw new Error('wepons is not array') }
    if (typeof text == 'string') {
        report.text = text
    } else { throw new Error('text is not str') }
    return report
}

function updateReport(db, report) {
    for (let i = 0; i < db.length; i++) {
        if (report.id === db[i].id) {
            throw new Error('olredy have report with this id')
        } else { continue }
    }
    if(!report.id & report.text & report.weapons & report.terroristName){
        throw new Error('failed to upload the report')
    }
    db.push(report)
    return db
}
let report = createReport(['vghsd','buzd'],'hjsv','ndk')

updateReport(dataBase,report)
console.log(dataBase)
// console.log(dataBase.sort((a, b) => a.id - b.id))
function sortedBy(db,field=id) {
    return db.sort((a, b) => a.field - b.field)
}


