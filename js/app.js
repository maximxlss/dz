const appOracle = (containerId, params = new Object()) => {
    params.locales ||= [
        {
            lang: "РУС",
            title: "Оракул",
            placeholder: "Задайте вопрос Оракулу....",
            button: "Получить ответ",
            defaultAnswer: "Ответ появится здесь....",
            error: "Пожалуйста, введите вопрос",
            answers: ["Да", "Нет", "Возможно", "Спроси позже", "Определённо", "Не могу сказать"]
        },
        {
            lang: "ENG",
            title: "Oracle",
            placeholder: "Ask the Oracle a question....",
            button: "Get an answer",
            defaultAnswer: "The answer will appear here....",
            error: "Please enter a question",
            answers: ["Yes", "No", "Maybe", "Ask later", "Definitely", "I can't say"]
        }
    ];
    params.headerColor ||= "#ad60eb";
    params.questionColor ||= "#f0f0f0";
    params.buttonColor ||= "#79f297";
    params.answerColor ||= "#f0f0f0";
  
    const container = document.getElementById(containerId);
    const wrapper = document.createElement("div");
    wrapper.classList.add("appOracle");
    container.append(wrapper);

    let answerField;
    let inputField;
    let lang;

    const init = () => {
        let currentLocaleIdx = JSON.parse(localStorage.getItem(`${containerId}_currentLocaleIdx`));
        if (currentLocaleIdx == null) {
            currentLocaleIdx = 0;
        }
        lang = params.locales[currentLocaleIdx];
        addCSS(params.css);
        initUI();
    };

    const addCSS = (css) => {
        if (css) {
            const link = document.createElement("link");
            link.setAttribute("href", css);
            link.setAttribute("rel", "stylesheet");
            document.head.append(link);
        }
    };
  
    const initUI = () => {
        showEnvir(lang);
        showFields(lang);
        showButtons(lang);
    };

    const showEnvir = () => {
        const header = document.createElement("div");
        header.classList.add("header");
        header.innerText = lang.title;
        header.style.backgroundColor = params.headerColor;
        wrapper.append(header);
    };

    const showFields = () => {
        answerField = document.createElement("p");
        answerField.classList.add("answerField");
        answerField.innerText = lang.defaultAnswer;
        answerField.style.backgroundColor = params.answerColor;
        wrapper.append(answerField);

        inputField = document.createElement("input");
        inputField.type = "text"
        inputField.classList.add("inputField");
        inputField.placeholder = lang.placeholder;
        inputField.style.backgroundColor = params.questionColor;
        wrapper.append(inputField);
    };

    const showButtons = () => {
        const askButton = document.createElement("button");
        askButton.classList.add("askButton");
        askButton.innerText = lang.button;
        askButton.addEventListener("click", getAnswer);
        askButton.style.backgroundColor = params.buttonColor;
        wrapper.append(askButton);

        const langSwitchButton = document.createElement("button");
        langSwitchButton.classList.add("langSwitchButton");
        langSwitchButton.innerText = lang.lang;
        langSwitchButton.addEventListener("click", changeLanguage);
        wrapper.append(langSwitchButton);
    };

    const getAnswer = () => {
        if (!inputField.value.trim()) {
            answerField.textContent = lang.error;
            return;
        }
        
        const randomIndex = Math.floor(Math.random() * lang.answers.length);
        answerField.textContent = lang.answers[randomIndex];
    };

    const changeLanguage = () => {
        wrapper.innerHTML = '';
        let currentLocaleIdx = JSON.parse(localStorage.getItem(`${containerId}_currentLocaleIdx`));
        if (currentLocaleIdx == null) {
            currentLocaleIdx = 0;
        }
        currentLocaleIdx = (currentLocaleIdx + 1) % params.locales.length;
        localStorage.setItem(`${containerId}_currentLocaleIdx`, JSON.stringify(currentLocaleIdx));
        lang = params.locales[currentLocaleIdx];
        initUI();
    }
  
    init();
};