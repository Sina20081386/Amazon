let html = ""
let sign = ""
let Home = ""
let Update = ""
let slide = ""
let slide2 = ""
let signinExperience = ""
let signinSecurely = ""
let createAccount = ""
let ScorePc = ""
let playGame = ""
let gymClothing = ""
let Apparel25 = ""
let FantasticFinds = ""
let Shinebrighter = ""
let pcGaming = ""
let UnveilRadiance = ""
let harmonyHome = ""
let FashionShoes = ""
let Shoes50 = ""
let animalsNeeds = ""
let VideoGame = ""
let FindsHome = ""
let funFamily = ""
let DealsCategories = ""
let StepIntoStyle = ""
let homeArrivals = ""
let AccessorizeLife = ""
let DiscoverArrivals = ""
let  levelupBeauty = "" 
let BabyProducts = ""
let HandpickedHome = ""
let GirlsEssentials = ""
let CurateSpace = ""
let thisSeason = ""
let BuildComputer = ""
let BookRead = ""
let GiftsCamera = ""
let TravelEssentials = ""
let Toys30 = ""
let Yoga50 = ""
let dealsEveryone = ""
let KeepExploring = ""
let ExploreDepartments = ""
let Top = ""
let footerData = ""
let UnitedStates = ""
let AlredyCustomer = ""
let PrivacyNotice = ""
let affiliates1996 = ""










let menuIcon = document.getElementById("menuIcon")
    let menuDiv = null
    
menuIcon.addEventListener("click",function(){
    if (!menuDiv) {
        menuDiv = document.createElement("div")
        menuDiv.className = "fixed top-0  left-0 w-[80%] [h-800px] z-10 overflow-y-scroll"









        menuDiv.innerHTML = `
        <div class=" bg-white h-[550px] ">
        <div class="w-full bg-[#232F3E] h-[150px]">
        <span class="w-[95%] text-end inline-block text-white mt-[10px]">Sign in 
        <i class="fas fa-user text-white text-xl ms-[10px]"></i>
         </span>
         <h3 class="mt-[20px] ms-[10px] text-white">Browse</h3>
         <h1 class="text-[30px] ms-[10px] text-white">Amazon</h1>
        </div>


        <div class="w-full h-[70px] border-b-4 border-gray-300 mt-[20px]">
        <a class="sm:w-[87%] md:w-[90%] lg:w-[95%] xl:w-[95%] inline-block text-black font-bold ms-[10px]">Amazon Home</a>
       <i class="fas fa-house-user text-black"></i>
        </div>



        <div class="w-full h-[70px] border-b-4 border-gray-300 mt-[20px]">
        <span class="w-[95%] inline-block text-black font-bold ms-[10px]">Trending</span>
        <a class="text-[#909090] ms-[10px] text-sm">Movers & Shakers</a>

        </div>

        <div class="w-full h-[150px]  mt-[20px]">
        <span class="w-[95%] inline-block text-black font-bold ms-[10px]">Top Departments</span>
        <a class="text-[#909090] ms-[10px] text-sm inline-block w-[95%] mt-[20px]>Home</a>
        <a class="text-[#909090] ms-[10px] text-sm inline-block w-[95%] mt-[20px]">Health & Household</a>
        <a class="text-[#909090] ms-[10px] text-sm inline-block w-[95%] mt-[20px]">Books</a>
                <a class="text-[#909090] ms-[10px] text-sm inline-block w-[95%] mt-[20px]">PC</a>
        <a class="text-[#909090] ms-[10px] text-sm inline-block w-[95%] mt-[20px]">See all

        <i class="fas fa-chevron-down"></i>
        </a>

        </div>





        </div>
        
        `

        closeBtn = document.createElement("button")
        closeBtn.innerText = "×"
        closeBtn.className = "fixed top-1 right-2 sm:right-14 md:right-20 lg:right-24 xl:right-52 text-white text-[45px]"
        closeBtn.addEventListener("click",function(){
            document.body.removeChild(menuDiv)
            document.body.removeChild(closeBtn)
            menuDiv = null
            closeBtn = null
        })
        document.body.appendChild(menuDiv)
        document.body.appendChild(closeBtn)
    }else {
        document.body.removeChild(menuDiv)
        document.body.removeChild(closeBtn)
        menuDiv = null
        closeBtn = null
    }


})









const fetchData= async()=>{
    let data = await fetch("http://localhost:3008/header")
    let header=await data.json()

 
    

    header.forEach((elem)=>{
       html+=`
       <div>
       <img src="${elem.img}"/>
       </div>
        


       ` 
        

        document.querySelector(".amazon").innerHTML=html
    })
}
const signinn= async()=>{
    let data = await fetch("http://localhost:3008/signin")
    let signin=await data.json()

 
    

    signin.forEach((elem)=>{
       sign+=`
       <div>
       <span">${elem.text}</span>
       </div>
        


       ` 
        

        document.querySelector(".signin").innerHTML=sign
    })
}
const home= async()=>{
    let data = await fetch("http://localhost:3008/home")
    let home=await data.json()

 
    

    home.forEach((elem)=>{
       Home+=`
       
       <a href="">${elem.text}</a>
       
        


       ` 
        

        document.querySelector("div.home").innerHTML=Home
    })
}


const locationUpdate = async()=>{
    let data = await fetch("http://localhost:3008/location")
    let locationUpdate=await data.json()

    locationUpdate.forEach((elem)=>{
        Update+=`
        <div>
        <a>${elem.text}</a>


        `

        document.querySelector("div.location>a").innerHTML=Update
    })
    

}




const slider = async()=>{
    let data = await fetch("http://localhost:3008/slide")
    let slider=await data.json()

    slider.forEach((elem)=>{
        slide+=`
        <div class="swiper-slide">
        <img class="" src="${elem.img}"/>
        </div>

        `

        document.querySelector("div.slider2>div.swiper>div.swiper-wrapper").innerHTML=slide
        
    })

    

}
const slider2= async()=>{
    let data = await fetch("http://localhost:3008/home")
    let slider2=await data.json()

 
    

    slider2.forEach((elem)=>{
       slide2+=`
       <div class="swiper-slide">
       <a href="" class="inline-block w-[80px]">${elem.text}</a>
       </div>
        


       ` 
        

        document.querySelector("div.slider1>div.swiper>div.swiper-wrapper").innerHTML=slide2
    })
}




const experience = async()=>{
    let data = await fetch("http://localhost:3008/experience")
    let experience=await data.json()

    experience.forEach((elem)=>{
        signinExperience+=`
        
        ${elem.text}
    
        

        `

        document.querySelector(".experience").innerHTML=signinExperience
    })

    

}






const securely = async()=>{
    let data = await fetch("http://localhost:3008/securely")
    let securely=await data.json()

    securely.forEach((elem)=>{
        signinSecurely+=`
        
        ${elem.text}
    
        

        `

        document.querySelector(".securely>a").innerHTML=signinSecurely
    })


}
    




const create = async()=>{
    let data = await fetch("http://localhost:3008/create")
    let create=await data.json()

    create.forEach((elem)=>{
        createAccount+=`
        
        ${elem.text}
    
        

        `

        document.querySelector(".create>a").innerHTML=createAccount
    })


}






const Score = async()=>{
    let data = await fetch("http://localhost:3008/Score")
    let Score=await data.json()

    Score.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            ScorePc += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            ScorePc += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    ScorePc += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Score").innerHTML=ScorePc

        
    })


}









const play = async()=>{
    let data = await fetch("http://localhost:3008/play")
    let play=await data.json()

    play.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            playGame += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            playGame += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    playGame += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".play").innerHTML=playGame

        
    })


}



const gym = async()=>{
    let data = await fetch("http://localhost:3008/gym")
    let gym=await data.json()

    gym.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            gymClothing += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            gymClothing += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    gymClothing += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".gym").innerHTML=gymClothing

        
    })


}
    







const Apparel = async()=>{
    let data = await fetch("http://localhost:3008/Apparel")
    let Apparel=await data.json()

    Apparel.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            Apparel25 += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            Apparel25 += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    Apparel25 += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Apparel").innerHTML=Apparel25

        
    })


}








const Fantastic = async()=>{
    let data = await fetch("http://localhost:3008/Fantastic")
    let Fantastic=await data.json()

    Fantastic.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            FantasticFinds += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            FantasticFinds += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    FantasticFinds += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Fantastic").innerHTML=FantasticFinds

        
    })


}












const Shine = async()=>{
    let data = await fetch("http://localhost:3008/Shine")
    let Shine=await data.json()

    Shine.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            Shinebrighter += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            Shinebrighter += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    Shinebrighter += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Shine").innerHTML=Shinebrighter

        
    })


}





const Pc = async()=>{
    let data = await fetch("http://localhost:3008/Pc")
    let Pc=await data.json()

    Pc.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            pcGaming += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            pcGaming += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    Shinebrighter += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Pc").innerHTML=pcGaming

        
    })


}




const Unveil = async()=>{
    let data = await fetch("http://localhost:3008/Unveil")
    let Unveil=await data.json()

    Unveil.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            UnveilRadiance += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            UnveilRadiance += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    UnveilRadiance += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Unveil").innerHTML=UnveilRadiance

        
    })


}












const harmony = async()=>{
    let data = await fetch("http://localhost:3008/harmony")
    let harmony=await data.json()

    harmony.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            harmonyHome += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            harmonyHome += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    harmonyHome += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".harmony").innerHTML=harmonyHome

        
    })


}






const Fashion = async()=>{
    let data = await fetch("http://localhost:3008/Fashion")
    let Fashion=await data.json()

    Fashion.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            FashionShoes += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            FashionShoes += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    FashionShoes += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Fashion").innerHTML=FashionShoes

        
    })


}









const Shoes = async()=>{
    let data = await fetch("http://localhost:3008/Shoes")
    let Shoes=await data.json()

    Shoes.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            Shoes50 += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            Shoes50 += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    Shoes50 += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Shoes").innerHTML=Shoes50

        
    })


}


const animals = async()=>{
    let data = await fetch("http://localhost:3008/animals")
    let animals=await data.json()

    animals.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            animalsNeeds += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            animalsNeeds += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    animalsNeeds += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".animals").innerHTML=animalsNeeds

        
    })


}






const Video = async()=>{
    let data = await fetch("http://localhost:3008/Video")
    let Video=await data.json()

    Video.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            VideoGame += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            VideoGame += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    VideoGame += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Video").innerHTML=VideoGame

        
    })


}




const Finds = async()=>{
    let data = await fetch("http://localhost:3008/Finds")
    let Finds=await data.json()

    Finds.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            FindsHome += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            FindsHome += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    FindsHome += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Finds").innerHTML=FindsHome

        
    })


}



const fun = async()=>{
    let data = await fetch("http://localhost:3008/fun")
    let fun=await data.json()

    fun.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            funFamily += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            funFamily += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    funFamily += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".fun").innerHTML=funFamily

        
    })


}




const Deals = async()=>{
    let data = await fetch("http://localhost:3008/Deals")
    let Deals=await data.json()

    Deals.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            DealsCategories += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            DealsCategories += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    DealsCategories += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Deals").innerHTML=DealsCategories

        
    })


}



const style = async()=>{
    let data = await fetch("http://localhost:3008/style")
    let style=await data.json()

    style.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            StepIntoStyle += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            StepIntoStyle += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    StepIntoStyle += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".style").innerHTML=StepIntoStyle

        
    })


}



const arrivals = async()=>{
    let data = await fetch("http://localhost:3008/arrivals")
    let arrivals=await data.json()

    arrivals.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            homeArrivals += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            homeArrivals += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    homeArrivals += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".arrivals").innerHTML=homeArrivals

        
    })


}



const Accessorize = async()=>{
    let data = await fetch("http://localhost:3008/Accessorize")
    let Accessorize=await data.json()

    Accessorize.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            AccessorizeLife += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            AccessorizeLife += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    AccessorizeLife += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Accessorize").innerHTML=AccessorizeLife

        
    })


}




const Discover = async()=>{
    let data = await fetch("http://localhost:3008/Discover")
    let Discover=await data.json()

    Discover.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            DiscoverArrivals += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            DiscoverArrivals += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    DiscoverArrivals += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]" >${elem.a}</a>
        `
        }


        document.querySelector(".Discover").innerHTML=DiscoverArrivals

        
    })


}


const beauty = async()=>{
    let data = await fetch("http://localhost:3008/beauty")
    let beauty=await data.json()

    beauty.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            levelupBeauty += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            levelupBeauty += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    levelupBeauty += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".beauty").innerHTML=levelupBeauty

        
    })


}



const Baby = async()=>{
    let data = await fetch("http://localhost:3008/Baby")
    let Baby=await data.json()

    Baby.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            BabyProducts += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.img) {
            BabyProducts += `
            <div class =" mt-[40px] w-[150px] ">
            <img src="${elem.img}" class="w-[100px]"/>
            
            </div>`
        }
        if (elem.a){
                    BabyProducts += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Baby").innerHTML=BabyProducts

        
    })


}





const Handpicked = async()=>{
    let data = await fetch("http://localhost:3008/Handpicked")
    let Handpicked=await data.json()

    Handpicked.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            HandpickedHome += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            HandpickedHome += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    HandpickedHome += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Handpicked").innerHTML=HandpickedHome

        
    })


}




const Girls = async()=>{
    let data = await fetch("http://localhost:3008/Girls")
    let Girls=await data.json()

    Girls.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            GirlsEssentials += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.img) {
            GirlsEssentials += `
            <div class =" mt-[40px] w-[150px] ">
            <img src="${elem.img}" class="w-[100px]"/>
            
            </div>`
        }
        if (elem.a){
                    GirlsEssentials += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Girls").innerHTML=GirlsEssentials

        
    })


}





const Curate = async()=>{
    let data = await fetch("http://localhost:3008/Curate")
    let Curate=await data.json()

    Curate.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            CurateSpace += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            CurateSpace += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    CurateSpace += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Curate").innerHTML=CurateSpace

        
    })


}





const season = async()=>{
    let data = await fetch("http://localhost:3008/season")
    let season=await data.json()

    season.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            thisSeason += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            thisSeason += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    thisSeason += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".season").innerHTML=thisSeason

        
    })


}






const Build = async()=>{
    let data = await fetch("http://localhost:3008/Build")
    let Build=await data.json()

    Build.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            BuildComputer += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            BuildComputer += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    BuildComputer += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Build").innerHTML=BuildComputer

        
    })


}



const Book = async()=>{
    let data = await fetch("http://localhost:3008/Book")
    let Book=await data.json()

    Book.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            BookRead += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            BookRead += `
            <div class="w-[150px]"> 
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    BookRead += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Book").innerHTML=BookRead

        
    })


}




const Camera = async()=>{
    let data = await fetch("http://localhost:3008/Camera")
    let Camera=await data.json()

    Camera.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            GiftsCamera += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.img) {
            GiftsCamera += `
            <div class =" mt-[40px] w-[150px] ">
            <img src="${elem.img}" class="w-[100px]"/>
            
            </div>`
        }
        if (elem.a){
                    GiftsCamera += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Camera").innerHTML=GiftsCamera

        
    })


}



const Travel = async()=>{
    let data = await fetch("http://localhost:3008/Travel")
    let Travel=await data.json()

    Travel.forEach((elem)=>{
        TravelEssentials+=`
        <a href=""> ${elem.text}</a>
        <img src="${elem.img}" class= "w-[350px]"/>
    
        

        `

        document.querySelector(".Travel").innerHTML=TravelEssentials
    })


}



const Toys = async()=>{
    let data = await fetch("http://localhost:3008/Toys")
    let Toys=await data.json()

    Toys.forEach((elem)=>{
        Toys30+=`
        <a href="">${elem.text}</a>
        <img src="${elem.img}" class= "w-[350px]"/>
    
        

        `

        document.querySelector(".Toys").innerHTML=Toys30
    })


}



const Yoga = async()=>{
    let data = await fetch("http://localhost:3008/Yoga")
    let Yoga=await data.json()

    Yoga.forEach((elem)=>{
        Yoga50+=`
        <a href="">${elem.text}</a>
        <img src="${elem.img}" class= "w-[350px]"/>
    
        

        `

        document.querySelector(".Yoga").innerHTML=Yoga50
    })


}




const deals = async()=>{
    let data = await fetch("http://localhost:3008/deals")
    let deals=await data.json()

    deals.forEach((elem)=>{
        dealsEveryone+=`
        <a href="">${elem.text}</a>
        <img src="${elem.img}" class= "w-[350px]"/>
    
        

        `

        document.querySelector(".deals").innerHTML=dealsEveryone
    })


}





const Keep = async()=>{
    let data = await fetch("http://localhost:3008/Keep")
    let Keep=await data.json()

    Keep.forEach((elem)=>{
        KeepExploring+=`
        <span>${elem.text}</span>
    
        

        `

        document.querySelector(".Keep").innerHTML=KeepExploring
    })


}



const Explore = async()=>{
    let data = await fetch("http://localhost:3008/Explore")
    let Explore=await data.json()

    Explore.forEach((elem,i)=>{
        
        if (i === 0 && elem.h2) {
            ExploreDepartments += `
            
            <div class="w-full ">
             <h2 class="">${elem.h2}</h2> 
   
            <div class="grid grid-cols-2">
            `
            
        }

        if (elem.text && elem.img) {
            ExploreDepartments += `
            <div class="w-[150px]">
            <img src="${elem.img}" class="w-[150px]"/>
            <span class=" ">${elem.text }</span>
            
            </div>`
        }
        if (elem.a){
                    ExploreDepartments += `
        </div>
        </div>
        <a href="" class="text-blue-500 mt-[20px]">${elem.a}</a>
        `
        }


        document.querySelector(".Explore").innerHTML=ExploreDepartments

        
    })


}


const Up = async()=>{
    let data = await fetch("http://localhost:3008/Up")
    let Up=await data.json()

    Up.forEach((elem)=>{
        Top+=`
        <a href="" class="">${elem.text}</a>
    
        

        `

        document.querySelector(".Up>div.Top").innerHTML=Top
    })


}


const footer = async () => {
    let data = await fetch("http://localhost:3008/footer")
    let footer = await data.json()

    footer.forEach((row) =>{
        footerData += `
        <ul class="">` 

        row.row.forEach((item) =>{
            footerData +=`
            <li class= "mt-[15px] ms-3">
            ${item}
            </li>
            `
        })
        footerData += `</ul>`
    })
    document.querySelector("div.footer").innerHTML=footerData

}


const English = async()=>{
    let data = await fetch("http://localhost:3008/English")
    let English=await data.json()

    English.forEach((elem)=>{
        UnitedStates+=`
        <a href="" class="mt-[15px]">${elem.text}</a>

    
        

        `

        document.querySelector(".English").innerHTML=UnitedStates
    })


}
const Alredy = async()=>{
    let data = await fetch("http://localhost:3008/Alredy")
    let Alredy=await data.json()

    Alredy.forEach((elem)=>{
        AlredyCustomer+=`
        <a href="" class="mt-[40px]">${elem.text}</a>

    
        

        `

        document.querySelector(".Alredy").innerHTML=AlredyCustomer
    })


}

const Privacy = async()=>{
    let data = await fetch("http://localhost:3008/Privacy")
    let Privacy=await data.json()

    Privacy.forEach((elem)=>{
        PrivacyNotice+=`
        <a href="" class="mt-[40px]">${elem.text}</a>

    
        

        `

        document.querySelector(".Privacy").innerHTML=PrivacyNotice
    })


}


const affiliates = async()=>{
    let data = await fetch("http://localhost:3008/affiliates")
    let affiliates=await data.json()

    affiliates.forEach((elem)=>{
        affiliates1996+=`
        <a href="" class="mt-[15px]">${elem.text}</a>

    
        

        `

        document.querySelector(".affiliates").innerHTML=affiliates1996
    })


}












fetchData()
signinn()
home()
locationUpdate()
slider()
slider2()
experience()
securely()
create()
Score()
play()
gym()
Apparel()
Fantastic()
Shine()
Pc()
Unveil()
harmony()
Fashion()
Shoes()
animals()
Video()
Finds()
fun()
Deals()
style()
arrivals()
Accessorize()
Discover()
beauty()
Baby()
Handpicked()
Girls()
Curate()
season()
Build()
Book()
Camera()
Travel()
Toys()
Yoga()
deals()
Keep()
Explore()
Up()
footer()
English()
Alredy()
Privacy()
affiliates()