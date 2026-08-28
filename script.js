const registrations = {

    "Baptism": {

        icon: "🌊",

        description:
        "Take your next step in your faith journey through baptism.",

        options: [

            {
                title: "Water Baptism",

                description:
                "Register for the next water baptism service.",

                form:
                "https://forms.google.com/YOUR_BAPTISM_FORM"
            },

            {
                title: "Baptism Preparation Class",

                description:
                "Prepare and learn more about baptism.",

                form:
                "https://forms.google.com/YOUR_BAPTISM_CLASS_FORM"
            }

        ]

    },


    "Equip Streams": {

        icon: "📖",

        description:
        "Grow deeper in your relationship with God through discipleship.",

        options: [

            {

                title:
                "Adventure in the Word",

                description:
                "Explore Scripture and grow in understanding God's Word.",

                form:
                "https://docs.google.com/forms/d/e/1FAIpQLSfqyrpcfYhjdeH-maA8B9Q6QdJ7pnJjB_a_qTTstv2cGGx1nw/viewform?usp=dialog"

            },


            {

                title:
                "Adventure in Prayer",

                description:
                "Develop a stronger and consistent prayer life.",

                form:
                "https://docs.google.com/forms/d/e/1FAIpQLSfzCVB9jMjCr2QBJ0NeACtm85dsp7uDZuWEvSClekDEbfFn2g/viewform?usp=dialog"

            },


            {

                title:
                "Adventure in Relationships",

                description:
                "Learn biblical principles for healthy relationships.",

                form:
                "https://forms.google.com/YOUR_RELATIONSHIP_FORM"

            },


            {

                title:
                "Biblical Manhood",

                description:
                "Discover your calling as a man and God's purpose for your life.",

                form:
                "https://docs.google.com/forms/d/e/1FAIpQLSddFA0f7kzEigy8yfuvNfd6EApsS9cbQsxPdznzhTSF7ahKyA/viewform?usp=dialog"

            },


            {

                title:
                "Adventure in Leadership",

                description:
                "Grow in Christ-like leadership and influence.",

                form:
                "https://forms.google.com/YOUR_LEADERSHIP_FORM"

            }

        ]

    },


    "Baby Dedication": {

        icon:"👶",

        description:
        "Dedicate your child and celebrate this special moment.",

        options:[

            {

                title:
                "Baby Dedication Registration",

                description:
                "Register your child for baby dedication.",

                form:
                "https://docs.google.com/forms/d/e/1FAIpQLScuGgloHAg4P5d-Uu1vZ0fBFY9GsWf9WoS-zucGDn96E8dUUg/viewform?usp=publish-editor"

            },


            {

                title:
                "Parent Preparation Class",

                description:
                "Prepare spiritually for baby dedication.",

                form:
                "https://forms.google.com/YOUR_PARENT_CLASS_FORM"

            }

        ]

    }

};





const categoryCards =
document.getElementById("categoryCards");


const optionCards =
document.getElementById("optionCards");


const categoriesSection =
document.getElementById("categories");


const optionsSection =
document.getElementById("options");


const optionTitle =
document.getElementById("optionTitle");





function loadCategories(){


    categoryCards.innerHTML="";


    Object.keys(registrations).forEach(category=>{


        const item =
        registrations[category];


        categoryCards.innerHTML += `

        <div class="card"
        onclick="openCategory('${category}')">


            <div class="icon">
                ${item.icon}
            </div>


            <h3>
                ${category}
            </h3>


            <p>
                ${item.description}
            </p>


        </div>

        `;


    });


}





function openCategory(category){


    const data =
    registrations[category];


    optionTitle.innerHTML =
    `${data.icon} ${category}`;


    optionCards.innerHTML="";



    data.options.forEach(option=>{


        optionCards.innerHTML += `


        <div class="card">


            <div class="icon">
                ${data.icon}
            </div>


            <h3>
                ${option.title}
            </h3>


            <p>
                ${option.description}
            </p>


            <button class="register"
            onclick="openForm('${option.form}')">

                Register

            </button>


        </div>


        `;


    });



    categoriesSection.classList.add("hidden");


    optionsSection.classList.remove("hidden");



    window.scrollTo({

        top:300,

        behavior:"smooth"

    });


}





function showCategories(){


    optionsSection.classList.add("hidden");


    categoriesSection.classList.remove("hidden");



    window.scrollTo({

        top:300,

        behavior:"smooth"

    });


}





function openForm(link){


    window.open(

        link,

        "_blank"

    );


}





document.getElementById("year").textContent =
new Date().getFullYear();




loadCategories();
