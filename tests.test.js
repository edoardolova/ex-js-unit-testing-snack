const { getInitials, createSlug, avarege, createSlug2, isPalindrome, createSlug3, findPostById, addPost, removePost, posts } = require("./functions.js");

let postsTest;
beforeEach(()=>{
    postsTest = [...posts];
})

describe('generazione di slug', ()=>{
    // Snack 2
    test("La funzione createSlug restituisce una stringa in lowercase.", ()=>{
        const result = createSlug('AdessO')
        expect(result).toBe('adesso')
    })

    // Snack 4
    test("La funzione createSlug2 sostituisce gli spazi con -.",()=>{
        const result= createSlug2("Questo è un test");
        expect(result).toBe("questo-e-un-test")
    })

    // Snack 6
    test("La funzione createSlug3 lancia un errore se il titolo è vuoto o non valido.",()=>{
        expect(()=> createSlug3('')).toThrow();
        expect(()=> createSlug3(null)).toThrow();
        expect(()=> createSlug3('titolo valido')).not.toThrow();
    })
})

describe('operazioni sulle stringhe',()=>{
    // Snack 1
    test("La funzione getInitials restituisce le iniziali di un nome completo.",()=>{
        const result = getInitials("Edoardo Lova");
        expect(result).toBe("EL")
    })

    // Snack 5
    test("La funzione isPalindrome verifica se una stringa è un palindromo.",()=>{
        const result = isPalindrome('otto');
        expect(result).toBeTruthy();
    })
})

describe('operazioni sugli array',()=>{
    // Snack 3
    test("La funzione average calcola la media aritmetica di un array di numeri.", ()=>{
        const result = avarege([2,3,4,5,6])
        expect(result).toBe(4)
    })

    // Snack 7
    test("La funzione findPostById restituisce il post corretto dato l’array di post e l’id",()=>{
        const result = findPostById(posts, 1);
        expect(result).toEqual({
            id: 1,
            title: 'title 1',
            slug: 'title-1'
        });
    })

    test("Ogni post ha le proprietà id, title e slug", () => {
    posts.forEach(post => {
        expect(post).toHaveProperty("id");
        expect(post).toHaveProperty("title");
        expect(post).toHaveProperty("slug");
    });
    });

    test("La funzione findPostById lancia un errore se l'id non è numerico", () => {
        expect(() => findPostById(posts, "2")).toThrow("l'id deve essere numerico");
    });

    test("La funzione findPostById lancia un errore se il post non esiste", () => {
        expect(() => findPostById(posts, 99)).toThrow("post non trovato");
    });

    test("La funzione findPostById lancia un errore se il primo parametro non è un array", () => {
        expect(() => findPostById("non è un array", 1)).toThrow("il primo parametro deve essere un array");
    });
})


describe('operazioni su posts',()=>{
    // Snack 8 (Bonus)
    test("Dopo aver aggiunto un post con la funzione addPost, l'array posts deve contenere un elemento in più.", ()=>{
        const result = addPost(postsTest, {id:5, title: 'titolo 5', slug: 'titolo-5'});
        expect(result).toHaveLength(5)
    })

    test("Dopo aver rimosso un post con la funzione removePost, l'array posts deve contenere un elemento in meno.",()=>{
        const result = removePost(postsTest, 1);
        expect(result).toHaveLength(3)
    })

    //Snack 9 (Bonus)
    test("Se si tenta di aggiungere un post con un id o uno slug già esistente, la funzione addPost deve lanciare un errore.",()=>{
        expect(()=> addPost(postsTest,{id:1 , title: 'title 1', slug:'title-54'})).toThrow("Id già esistente")
        expect(()=> addPost(postsTest,{id:16 , title: 'title 1', slug:'title-1'})).toThrow("Slug già esistente")
    })

    // Snack 10 (Bonus)
    test("Se viene passato un array di post come secondo argomento, la funzione createSlug incrementa di 1 se lo slug esiste già.",()=>{
        expect(createSlug2('title 1', posts)).toBe('title-1-1')
    })
})
















