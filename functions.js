const posts = [
    {
        id: 1,
        title: 'title 1',
        slug: 'title-1'
    },
    {
        id: 2,
        title: 'title 2',
        slug: 'title-2'
    },
    {
        id: 3,
        title: 'title 3',
        slug: 'title-3'
    },
    {
        id: 4,
        title: 'title 4',
        slug: 'title-4'
    }
]


function getInitials(completeName){
    const words = completeName.split(' ');
    const initials = words.map(word => word[0]).join('')
    return initials;
}

function createSlug(string){
    return string.toLowerCase()
}

function avarege(arrNumb){
    total = arrNumb.reduce((acc, current)=> acc + current,0)
    return total / arrNumb.length
}

function createSlug2(string, posts) {
    let slug = string
    .toLowerCase()
    .normalize("NFD")              
    .replace(/[\u0300-\u036f]/g, "") 
    .split(/\s+/)
    .join('-');
    if (posts) {
        for (let index = 0; index < posts.length; index++) {
            const post = posts[index];
            if (post.slug === slug) {
                return slug + '-1'
            }
        }
    }

    return slug;
}

function isPalindrome(word){
    return word === word.split('').reverse().join('')
}


function createSlug3(title){
    if (!title || title.trim() === '') {
        throw new Error('titolo non valido')
    }

}

function findPostById(postsArray, id) {
  if (!Array.isArray(postsArray)) {
    throw new Error("il primo parametro deve essere un array");
  }

  if (typeof id !== "number") {
    throw new Error("l'id deve essere numerico");
  }

  const post = postsArray.find(p => p.id === id);
  if (!post) {
    throw new Error("post non trovato");
  }

  return post;
}


function addPost(posts, postToAdd){
    const newPostID = posts.find(post => post.id === postToAdd.id)
    const newPostSlug = posts.find(post => post.slug === postToAdd.slug)
    if (newPostID) {
        throw new Error('Id già esistente');
    }

    if(newPostSlug){
        throw new Error('Slug già esistente');
    }
    posts.push(postToAdd)
    return posts;
}

function removePost(posts, idToRemove) {
  const index = posts.findIndex(post => post.id === idToRemove);
  if (index === -1) {
    throw new Error("Post non trovato");
  }

  posts.splice(index, 1);
  return posts;
}



module.exports = {getInitials, createSlug, avarege, createSlug2, isPalindrome, createSlug3, findPostById, addPost, removePost, posts};