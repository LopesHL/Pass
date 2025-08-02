export default function generatePass(){
    let password: string =''
    let characters: string = 'Aa@$#&*0123456789TLDldt%!?WwRrJjMmPpOoPpEesS/=;QqYyZzXx,VvUu.^~'
    let passWordLength = 19

    for(let index = 0; index < passWordLength; index++){
        password += characters.charAt(
            Math.floor(Math.random() * characters.length)
        )
    }

    return password
}