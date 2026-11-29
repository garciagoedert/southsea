import { db, app } from './firebase-config.js';
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, orderBy, doc, getDoc, setDoc, getDocs, Timestamp, updateDoc } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";
import { loadComponents, setupUIListeners, listenForChatNotifications } from './common-ui.js';

const auth = getAuth(app);

// Elementos do DOM
const groupList = document.getElementById('group-list');
const directMessageList = document.getElementById('direct-message-list');
const chatTitle = document.getElementById('chat-title');
const chatMessages = document.getElementById('chat-messages');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');
const scrollToBottomBtn = document.getElementById('scrollToBottomBtn');
const newGroupBtn = document.getElementById('newGroupBtn');
const newGroupModal = document.getElementById('newGroupModal');
const closeGroupModalBtn = document.getElementById('closeGroupModalBtn');
const cancelGroupBtn = document.getElementById('cancelGroupBtn');
const createGroupBtn = document.getElementById('createGroupBtn');
const groupNameInput = document.getElementById('groupName');
const groupMembersContainer = document.getElementById('group-members');
const userSearchInput = document.getElementById('user-search-input');
const searchResultsContainer = document.getElementById('search-results');
const viewAsBtn = document.getElementById('viewAsBtn');
const viewAsModal = document.getElementById('viewAsModal');
const closeViewAsModalBtn = document.getElementById('closeViewAsModalBtn');
const viewAsUserSearchInput = document.getElementById('viewAs-user-search-input');
const viewAsSearchResultsContainer = document.getElementById('viewAs-search-results');
const viewAsBanner = document.getElementById('viewAsBanner');
const viewAsBannerText = document.getElementById('viewAsBannerText');
const exitViewAsBtn = document.getElementById('exitViewAsBtn');
const emojiButton = document.getElementById('emoji-button');
const emojiPickerContainer = document.getElementById('emoji-picker-container');
const reactionEmojiPickerContainer = document.getElementById('reaction-emoji-picker-container');


// Variáveis de estado
let currentChatId = null;
let currentReactionMessageId = null; // Para saber a qual mensagem a reação se aplica
let isViewingAs = false;
let viewingAsUser = null;
let allUsers = []; // Usado para popular o modal de criação de grupo
const userCache = new Map(); // Cache para dados de usuários
const originalTitle = document.title;

// Ponto de entrada principal
function initializeChat() {
    setupChatUpdateListener(); // Configura o listener para receber dados do common-ui.js

    const user = JSON.parse(sessionStorage.getItem('currentUser'));
    
    if (user && user.id) {
        console.log("Usuário da sessão autenticado:", user.id);
        
        // Controla a visibilidade do botão "Novo Grupo" e "Ver como"
        if (user.role === 'admin') {
            viewAsBtn.classList.remove('hidden');
        } else {
            newGroupBtn.classList.add('hidden');
        }

        // A chamada a populateConversationsList não é mais necessária aqui,
        // pois os dados agora chegam através do evento 'chat-data-updated'.
        fetchAllUsersForModal(user);
    } else {
        console.log("Nenhum usuário na sessão, redirecionando para o login...");
        // window.location.href = 'login.html'; // Descomente se necessário
    }
}

// Busca todos os usuários, popula o cache e o modal
function fetchAllUsersForModal(currentUser) {
    const usersCollection = collection(db, 'users');
    onSnapshot(usersCollection, (snapshot) => {
        allUsers = [];
        snapshot.forEach(doc => {
            const userData = { id: doc.id, ...doc.data() };
            allUsers.push(userData);
            if (!userCache.has(doc.id)) {
                userCache.set(doc.id, userData);
            }
        });
        populateGroupMembers(currentUser);
    }, (error) => {
        console.error("Erro ao buscar todos os usuários:", error);
    });
}

// Ouve o evento global e atualiza a UI da página de chat
function setupChatUpdateListener() {
    document.addEventListener('chat-data-updated', (event) => {
        const { groups, directMessages, totalUnreadCount, currentUser } = event.detail;

        // 1. Atualiza o título da página
        if (totalUnreadCount > 0) {
            document.title = `(${totalUnreadCount}) ${originalTitle}`;
        } else {
            document.title = originalTitle;
        }

        // 2. Ordena as listas
        const sortChats = (a, b) => {
            const timeA = a.lastMessage?.timestamp?.toMillis() || 0;
            const timeB = b.lastMessage?.timestamp?.toMillis() || 0;
            return timeB - timeA;
        };
        groups.sort(sortChats);
        directMessages.sort(sortChats);

        // 3. Renderiza as listas de conversas
        renderChatLists(groups, directMessages, currentUser);
    });
}

async function renderChatLists(groups, directMessages, currentUser) {
    // Renderiza grupos (síncrono)
    groupList.replaceChildren();
    groups.forEach(group => {
        renderGroupItem(group, group.id, currentUser);
    });

    // Garante que os dados dos usuários das DMs estejam no cache
    const userIdsToFetch = directMessages
        .map(dm => dm.members.find(id => id !== currentUser.id))
        .filter(id => id && !userCache.has(id));

    if (userIdsToFetch.length > 0) {
        // Busca os usuários que faltam em lotes de 10 (limite do 'in')
        const promises = [];
        for (let i = 0; i < userIdsToFetch.length; i += 10) {
            const batch = userIdsToFetch.slice(i, i + 10);
            const q = query(collection(db, 'users'), where('__name__', 'in', batch));
            promises.push(getDocs(q));
        }
        const snapshots = await Promise.all(promises);
        snapshots.forEach(snapshot => {
            snapshot.forEach(doc => {
                userCache.set(doc.id, { id: doc.id, ...doc.data() });
            });
        });
    }

    // Agora que o cache está populado, renderiza as DMs (síncrono)
    directMessageList.replaceChildren();
    directMessages.forEach(dm => {
        renderUserItem(dm, dm.id, currentUser);
    });
}


function renderGroupItem(chat, chatId, currentUser) {
    const groupElement = document.createElement('div');
    groupElement.setAttribute('data-chat-id', chatId);
    groupList.appendChild(groupElement);

    const safeCurrentUserKey = currentUser.id.replace(/\./g, '_');
    const unreadCount = chat.unreadCount?.[safeCurrentUserKey] || 0;
    const hasUnread = unreadCount > 0;

    const unreadClasses = 'bg-slate-200 dark:bg-slate-700 font-bold';
    groupElement.className = `flex items-center justify-between p-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-lg transition-colors duration-150 ${hasUnread ? unreadClasses : ''}`;

    groupElement.innerHTML = `
        <div class="truncate font-bold">${chat.name}</div>
        ${hasUnread ? `<div class="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 ml-2">${unreadCount}</div>` : ''}
    `;

    groupElement.onclick = () => {
        currentChatId = chatId;
        sessionStorage.setItem('activeChatId', chatId);
        chatTitle.textContent = chat.name;
        loadMessages(chatId);
        enableChatInput();
    };
}

function renderUserItem(chat, chatId, currentUser) {
    const otherUserId = chat.members.find(id => id !== currentUser.id);
    if (otherUserId && userCache.has(otherUserId)) {
        const otherUserData = userCache.get(otherUserId);
        
        const userElement = document.createElement('div');
        userElement.setAttribute('data-chat-id', chatId);
        directMessageList.appendChild(userElement);
                
        const safeCurrentUserKey = currentUser.id.replace(/\./g, '_');
                const unreadCount = chat.unreadCount?.[safeCurrentUserKey] || 0;
                const hasUnread = unreadCount > 0;

                const unreadClasses = 'bg-slate-200 dark:bg-slate-700 font-bold';
                userElement.className = `flex items-center justify-between p-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-lg transition-colors duration-150 ${hasUnread ? unreadClasses : ''}`;
                
                const avatarHtml = otherUserData.profilePicture
                    ? `<img src="${otherUserData.profilePicture}" alt="Foto de perfil" class="w-10 h-10 rounded-full mr-3 flex-shrink-0">`
                    : `<div class="w-10 h-10 rounded-full mr-3 flex-shrink-0 bg-gray-300 dark:bg-gray-700 flex items-center justify-center"><i class="fas fa-user-circle text-gray-500 dark:text-gray-400 text-2xl"></i></div>`;

                userElement.innerHTML = `
                    <div class="flex items-center overflow-hidden">
                        ${avatarHtml}
                        <div class="overflow-hidden">
                            <div class="truncate">${otherUserData.name || 'Usuário'}</div>
                            <div class="text-sm text-gray-500 dark:text-gray-400 truncate">${otherUserData.email}</div>
                        </div>
                    </div>
                    ${hasUnread ? `<div class="bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center flex-shrink-0 ml-2">${unreadCount}</div>` : ''}
                `;
        userElement.onclick = () => {
            currentChatId = chatId;
            sessionStorage.setItem('activeChatId', chatId);
            chatTitle.textContent = otherUserData.name || otherUserData.email;
            loadMessages(chatId);
            enableChatInput();
        };
    }
}

// Busca de usuários (Live Search)
async function searchUser() {
    const searchTerm = userSearchInput.value.trim();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!searchTerm || !currentUser) {
        searchResultsContainer.replaceChildren();
        searchResultsContainer.classList.add('hidden');
        return;
    }

    const usersCollection = collection(db, 'users');
    const endTerm = searchTerm + '\uf8ff';

    const nameQuery = query(usersCollection, orderBy('name'), where('name', '>=', searchTerm), where('name', '<', endTerm));
    const emailQuery = query(usersCollection, orderBy('email'), where('email', '>=', searchTerm), where('email', '<', endTerm));

    const [nameSnapshot, emailSnapshot] = await Promise.all([getDocs(nameQuery), getDocs(emailQuery)]);
    const foundUsers = new Map();

    nameSnapshot.forEach(doc => foundUsers.set(doc.id, { id: doc.id, ...doc.data() }));
    emailSnapshot.forEach(doc => foundUsers.set(doc.id, { id: doc.id, ...doc.data() }));

    searchResultsContainer.replaceChildren();
    if (foundUsers.size === 0) {
        searchResultsContainer.innerHTML = '<div class="p-2 text-gray-500">Nenhum usuário encontrado.</div>';
    } else {
        foundUsers.forEach(foundUser => {
            if (foundUser.id !== currentUser.id) {
                const userElement = document.createElement('div');
                userElement.className = 'flex items-center p-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-lg';
                
                const avatarHtml = foundUser.profilePicture
                    ? `<img src="${foundUser.profilePicture}" alt="Foto de perfil" class="w-10 h-10 rounded-full mr-3">`
                    : `<div class="w-10 h-10 rounded-full mr-3 bg-gray-300 dark:bg-gray-700 flex items-center justify-center"><i class="fas fa-user-circle text-gray-500 dark:text-gray-400 text-2xl"></i></div>`;

                userElement.innerHTML = `
                    ${avatarHtml}
                    <div>
                        <div class="font-bold">${foundUser.name || 'Usuário'}</div>
                        <div class="text-sm text-gray-400">${foundUser.email}</div>
                    </div>
                `;
                userElement.onclick = () => {
                    startChat(foundUser.id, foundUser.name || foundUser.email);
                    userSearchInput.value = '';
                    searchResultsContainer.classList.add('hidden');
                };
                searchResultsContainer.appendChild(userElement);
            }
        });
    }
    searchResultsContainer.classList.remove('hidden');
}

// Popula os membros no modal de criação de grupo
function populateGroupMembers(currentUser) {
    if (!currentUser) return;
    groupMembersContainer.replaceChildren();
    allUsers.forEach(u => {
        if (u.id !== currentUser.id) {
            const memberElement = document.createElement('div');
            memberElement.className = 'flex items-center';
            memberElement.innerHTML = `
                <input type="checkbox" id="user-${u.id}" value="${u.id}" class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 bg-gray-700">
                <label for="user-${u.id}" class="ml-2 block text-sm text-gray-300">${u.displayName || u.email}</label>
            `;
            groupMembersContainer.appendChild(memberElement);
        }
    });
}

// Inicia um chat (1-a-1)
async function startChat(otherUserId, otherUserName) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;

    const chatId = [currentUser.id, otherUserId].sort().join('_');
    currentChatId = chatId;
    sessionStorage.setItem('activeChatId', chatId);

    const chatRef = doc(db, 'chats', chatId);
    const chatSnap = await getDoc(chatRef);

    if (!chatSnap.exists()) {
        await setDoc(chatRef, {
            members: [currentUser.id, otherUserId],
            isGroup: false,
            createdAt: serverTimestamp(),
            unreadCount: {
                [currentUser.id.replace(/\./g, '_')]: 0,
                [otherUserId.replace(/\./g, '_')]: 0
            }
        });
    }

    chatTitle.textContent = otherUserName || 'Chat';
    loadMessages(chatId);
    enableChatInput();
}

// Carrega as mensagens de um chat e marca como lidas
async function loadMessages(chatId) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;

    const chatRef = doc(db, 'chats', chatId);
    const safeCurrentUserKey = currentUser.id.replace(/\./g, '_');
    await updateDoc(chatRef, { [`unreadCount.${safeCurrentUserKey}`]: 0 });

    const chatDoc = await getDoc(chatRef);
    const isGroup = chatDoc.data()?.isGroup || false;

    const messagesCollection = collection(db, 'chats', chatId, 'messages');
    const q = query(messagesCollection, orderBy('timestamp'));

    let isInitialLoad = true;
    onSnapshot(q, (snapshot) => {
        chatMessages.replaceChildren();
        snapshot.forEach(messageDoc => {
            const messageId = messageDoc.id;
            const message = messageDoc.data();

            if (message.senderId !== currentUser.id && message.status !== 'lido') {
                updateDoc(messageDoc.ref, { status: 'lido' });
            }

            const isSender = message.senderId === currentUser.id;
            
            let senderInfoHtml = '';
            if (isGroup && !isSender) {
                const senderData = userCache.get(message.senderId);
                if (senderData) {
                    const avatarHtml = senderData.profilePicture
                        ? `<img src="${senderData.profilePicture}" class="w-6 h-6 rounded-full mr-2">`
                        : `<div class="w-6 h-6 rounded-full mr-2 bg-gray-300 dark:bg-gray-700 flex items-center justify-center"><i class="fas fa-user-circle text-gray-500 dark:text-gray-400 text-sm"></i></div>`;

                    senderInfoHtml = `
                        <div class="flex items-center mb-1">
                            ${avatarHtml}
                            <span class="text-sm font-bold text-gray-600 dark:text-gray-400">${senderData.name || 'Usuário'}</span>
                        </div>
                    `;
                }
            }

            let messageTime = '';
            if (message.timestamp) {
                const date = message.timestamp.toDate();
                messageTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            }

            const messageElement = document.createElement('div');
            messageElement.className = `message-container group relative flex flex-col mb-2 max-w-xs ${isSender ? 'items-end self-end' : 'items-start self-start'}`;
            messageElement.setAttribute('data-message-id', messageId);

            const bubbleClass = isSender ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700';

            // Renderiza as reações
            let reactionsHtml = '<div class="reactions-container flex gap-1 mt-1">';
            if (message.reactions) {
                for (const [emoji, userIds] of Object.entries(message.reactions)) {
                    if (userIds.length > 0) {
                        const isReactedByUser = userIds.includes(currentUser.id);
                        const reactionBg = isReactedByUser ? 'bg-blue-200 dark:bg-blue-800' : 'bg-gray-200 dark:bg-gray-600';
                        reactionsHtml += `
                            <div class="reaction-emoji ${reactionBg} rounded-full px-2 py-0.5 text-xs flex items-center cursor-pointer" data-emoji="${emoji}">
                                <span>${emoji}</span>
                                <span class="ml-1 text-gray-800 dark:text-gray-200">${userIds.length}</span>
                            </div>
                        `;
                    }
                }
            }
            reactionsHtml += '</div>';

            messageElement.innerHTML = `
                ${senderInfoHtml}
                <div class="message-bubble relative p-2 rounded-lg ${bubbleClass}">
                    ${message.text}
                     <button class="add-reaction-btn absolute top-[-10px] ${isSender ? 'left-[-25px]' : 'right-[-25px]'} p-1 rounded-full bg-gray-100 dark:bg-gray-600 text-gray-500 dark:text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity">
                        <i class="fas fa-smile"></i>
                    </button>
                </div>
                ${reactionsHtml}
                <div class="flex items-center text-gray-500 dark:text-gray-400 mt-1" style="font-size: 0.65rem; line-height: 0.8rem;">
                    <span>${messageTime}</span>
                    ${isSender ? getStatusIcon(message.status) : ''}
                </div>
            `;
            
            chatMessages.appendChild(messageElement);
        });

        // Adiciona event listeners para os botões de reação após renderizar
        document.querySelectorAll('.reaction-emoji').forEach(el => {
            el.addEventListener('click', () => {
                const messageId = el.closest('.message-container').dataset.messageId;
                const emoji = el.dataset.emoji;
                toggleReaction(chatId, messageId, emoji);
            });
        });
        document.querySelectorAll('.add-reaction-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                currentReactionMessageId = e.currentTarget.closest('.message-container').dataset.messageId;
                
                const rect = e.currentTarget.getBoundingClientRect();
                reactionEmojiPickerContainer.style.top = `${rect.top - reactionEmojiPickerContainer.offsetHeight}px`;
                reactionEmojiPickerContainer.style.left = `${rect.left}px`;
                reactionEmojiPickerContainer.style.display = 'block';

                const reactionEmojiPicker = reactionEmojiPickerContainer.querySelector('emoji-picker');
                if (document.documentElement.classList.contains('dark')) {
                    reactionEmojiPicker.classList.remove('light');
                    reactionEmojiPicker.classList.add('dark');
                } else {
                    reactionEmojiPicker.classList.remove('dark');
                    reactionEmojiPicker.classList.add('light');
                }
            });
        });

        const isScrolledToBottom = chatMessages.scrollHeight - chatMessages.clientHeight <= chatMessages.scrollTop + 1;
        
        if (isInitialLoad || isScrolledToBottom) {
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
        
        const chatRef = doc(db, 'chats', chatId);
        const safeCurrentUserKey = currentUser.id.replace(/\./g, '_');
        getDoc(chatRef).then(docSnap => {
            if (docSnap.exists() && docSnap.data().unreadCount?.[safeCurrentUserKey] > 0) {
                updateDoc(chatRef, { [`unreadCount.${safeCurrentUserKey}`]: 0 });
            }
        });

        isInitialLoad = false;
    });
}

function getStatusIcon(status) {
    if (isViewingAs) return ''; // Não mostra o status no modo "Ver como"
    if (status === 'lido') {
        return `<span class="text-blue-400 ml-2">✓✓</span>`;
    } else if (status === 'entregue') {
        return `<span class="text-gray-400 ml-2">✓✓</span>`;
    }
    return `<span class="text-gray-400 ml-2">✓</span>`;
}

// Adiciona ou remove uma reação
async function toggleReaction(chatId, messageId, emoji) {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser || isViewingAs) return;

    const messageRef = doc(db, 'chats', chatId, 'messages', messageId);

    try {
        const messageSnap = await getDoc(messageRef);
        if (messageSnap.exists()) {
            const messageData = messageSnap.data();
            const reactions = messageData.reactions || {};
            
            // Se o emoji não existe nas reações, inicializa
            if (!reactions[emoji]) {
                reactions[emoji] = [];
            }

            const userIndex = reactions[emoji].indexOf(currentUser.id);

            if (userIndex > -1) {
                // Usuário já reagiu, então remove a reação
                reactions[emoji].splice(userIndex, 1);
                // Se não houver mais ninguém reagindo com este emoji, remove o emoji
                if (reactions[emoji].length === 0) {
                    delete reactions[emoji];
                }
            } else {
                // Usuário ainda não reagiu, adiciona a reação
                reactions[emoji].push(currentUser.id);
            }

            await updateDoc(messageRef, { reactions });
        }
    } catch (error) {
        console.error("Erro ao atualizar reação:", error);
    }
}


// Envia uma mensagem
async function sendMessage() {
    if (isViewingAs) {
        console.log("Envio de mensagens desabilitado no modo 'Ver como'.");
        return;
    }
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;

    const text = messageInput.value.trim();
    if (text && currentChatId) {
        const messagesCollection = collection(db, 'chats', currentChatId, 'messages');
        const chatRef = doc(db, 'chats', currentChatId);
        
        try {
            // Adiciona a nova mensagem com status 'enviado'
            await addDoc(messagesCollection, {
                text: text,
                senderId: currentUser.id,
                timestamp: serverTimestamp(),
                status: 'enviado' 
            });

            // Atualiza o documento do chat com a última mensagem e incrementa o contador de não lidas
            const chatSnap = await getDoc(chatRef);
            if (chatSnap.exists()) {
                const chatData = chatSnap.data();
                const unreadCountUpdate = {};

                if (chatData.isGroup) {
                    // Para grupos, incrementa para todos os outros membros
                    chatData.members.forEach(memberId => {
                        if (memberId !== currentUser.id) {
                            const safeMemberKey = memberId.replace(/\./g, '_');
                            unreadCountUpdate[`unreadCount.${safeMemberKey}`] = (chatData.unreadCount?.[safeMemberKey] || 0) + 1;
                        }
                    });
                } else {
                    // Para chats 1-a-1, incrementa apenas para o outro usuário
                    const otherUserId = chatData.members.find(id => id !== currentUser.id);
                    if (otherUserId) {
                        const safeOtherUserKey = otherUserId.replace(/\./g, '_');
                        unreadCountUpdate[`unreadCount.${safeOtherUserKey}`] = (chatData.unreadCount?.[safeOtherUserKey] || 0) + 1;
                    }
                }

                await updateDoc(chatRef, {
                    lastMessage: {
                        text: text,
                        senderId: currentUser.id,
                        timestamp: serverTimestamp()
                    },
                    ...unreadCountUpdate
                });
            }

            messageInput.value = '';
        } catch (error) {
            console.error("Erro ao enviar mensagem:", error);
        }
    }
}

// Cria um novo grupo
async function createGroup() {
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!currentUser) return;

    const groupName = groupNameInput.value.trim();
    const selectedMembers = Array.from(groupMembersContainer.querySelectorAll('input:checked')).map(input => input.value);
    
    if (groupName && selectedMembers.length > 0) {
        selectedMembers.push(currentUser.id);
        const chatsCollection = collection(db, 'chats');
        try {
            const newGroup = await addDoc(chatsCollection, {
                name: groupName,
                members: selectedMembers,
                isGroup: true,
                createdAt: serverTimestamp()
            });
            currentChatId = newGroup.id;
            sessionStorage.setItem('activeChatId', newGroup.id);
            chatTitle.textContent = groupName;
            loadMessages(newGroup.id);
            newGroupModal.classList.add('hidden');
        } catch (error) {
            console.error("Error creating group:", error);
        }
    }
}

function enableChatInput() {
    if (isViewingAs) {
        messageInput.disabled = true;
        sendButton.disabled = true;
        messageInput.placeholder = "Visualizando como outro usuário (somente leitura)";
    } else {
        messageInput.disabled = false;
        sendButton.disabled = false;
        messageInput.placeholder = "Digite sua mensagem...";
    }
}

// --- Lógica do "Ver como" ---

// Abre o modal "Ver como"
viewAsBtn.addEventListener('click', () => {
    viewAsModal.classList.remove('hidden');
    viewAsUserSearchInput.focus();
});

// Fecha o modal "Ver como"
closeViewAsModalBtn.addEventListener('click', () => {
    viewAsModal.classList.add('hidden');
});

// Busca de usuários para o modal "Ver como"
async function searchUserForViewAs() {
    const searchTerm = viewAsUserSearchInput.value.trim();
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (!searchTerm || !currentUser) {
        viewAsSearchResultsContainer.replaceChildren();
        return;
    }

    const usersCollection = collection(db, 'users');
    const endTerm = searchTerm + '\uf8ff';

    const nameQuery = query(usersCollection, orderBy('name'), where('name', '>=', searchTerm), where('name', '<', endTerm));
    const emailQuery = query(usersCollection, orderBy('email'), where('email', '>=', searchTerm), where('email', '<', endTerm));

    const [nameSnapshot, emailSnapshot] = await Promise.all([getDocs(nameQuery), getDocs(emailQuery)]);
    const foundUsers = new Map();

    nameSnapshot.forEach(doc => foundUsers.set(doc.id, { id: doc.id, ...doc.data() }));
    emailSnapshot.forEach(doc => foundUsers.set(doc.id, { id: doc.id, ...doc.data() }));

    viewAsSearchResultsContainer.replaceChildren();
    if (foundUsers.size === 0) {
        viewAsSearchResultsContainer.innerHTML = '<div class="p-2 text-gray-500">Nenhum usuário encontrado.</div>';
    } else {
        foundUsers.forEach(foundUser => {
            if (foundUser.id !== currentUser.id) {
                const userElement = document.createElement('div');
                userElement.className = 'flex items-center p-2 hover:bg-gray-200 dark:hover:bg-gray-700 cursor-pointer rounded-lg';
                
                const avatarHtml = foundUser.profilePicture
                    ? `<img src="${foundUser.profilePicture}" alt="Foto de perfil" class="w-10 h-10 rounded-full mr-3">`
                    : `<div class="w-10 h-10 rounded-full mr-3 bg-gray-300 dark:bg-gray-700 flex items-center justify-center"><i class="fas fa-user-circle text-gray-500 dark:text-gray-400 text-2xl"></i></div>`;

                userElement.innerHTML = `
                    ${avatarHtml}
                    <div>
                        <div class="font-bold">${foundUser.name || 'Usuário'}</div>
                        <div class="text-sm text-gray-400">${foundUser.email}</div>
                    </div>
                `;
                userElement.onclick = () => {
                    startViewingAs(foundUser);
                };
                viewAsSearchResultsContainer.appendChild(userElement);
            }
        });
    }
}


// Inicia o modo "Ver como"
function startViewingAs(user) {
    isViewingAs = true;
    viewingAsUser = user;

    // Mostra o banner
    viewAsBannerText.textContent = `Visualizando como ${user.name}`;
    viewAsBanner.classList.remove('hidden');
    viewAsBanner.classList.add('flex');


    // Limpa a interface
    groupList.replaceChildren();
    directMessageList.replaceChildren();
    chatMessages.replaceChildren();
    chatTitle.textContent = `Visualizando como ${user.name}`;
    
    // Desabilita o input
    enableChatInput();

    // Carrega as conversas do usuário selecionado, reiniciando o listener
    listenForChatNotifications(user);

    // Fecha o modal
    viewAsModal.classList.add('hidden');
    viewAsUserSearchInput.value = '';
    viewAsSearchResultsContainer.replaceChildren();
}

// Sai do modo "Ver como"
function exitViewingAs() {
    isViewingAs = false;
    viewingAsUser = null;

    // Esconde o banner
    viewAsBanner.classList.add('hidden');
    viewAsBanner.classList.remove('flex');

    // Limpa a interface
    groupList.replaceChildren();
    directMessageList.replaceChildren();
    chatMessages.replaceChildren();
    chatTitle.textContent = 'Selecione uma conversa';

    // Recarrega o chat com o usuário original (admin), reiniciando o listener
    const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
    if (currentUser) {
        listenForChatNotifications(currentUser);
    }
    
    // Habilita o input
    enableChatInput();
}


// Event Listeners

// --- Lógica do Seletor de Emojis ---
emojiButton.addEventListener('click', (event) => {
    event.stopPropagation(); // Impede que o clique no documento feche o seletor imediatamente

    // Ajusta o tema do seletor de emojis (dark/light) ao abrir
    const emojiPicker = document.querySelector('emoji-picker');
    if (document.documentElement.classList.contains('dark')) {
        emojiPicker.classList.remove('light');
        emojiPicker.classList.add('dark');
    } else {
        emojiPicker.classList.remove('dark');
        emojiPicker.classList.add('light');
    }

    const isHidden = emojiPickerContainer.style.display === 'none' || emojiPickerContainer.style.display === '';
    emojiPickerContainer.style.display = isHidden ? 'block' : 'none';
});

emojiPickerContainer.querySelector('emoji-picker').addEventListener('emoji-click', event => {
    messageInput.value += event.detail.unicode;
    messageInput.focus();
});

reactionEmojiPickerContainer.querySelector('emoji-picker').addEventListener('emoji-click', event => {
    if (currentReactionMessageId) {
        toggleReaction(currentChatId, currentReactionMessageId, event.detail.unicode);
        reactionEmojiPickerContainer.style.display = 'none';
        currentReactionMessageId = null;
    }
});
// --- Fim da Lógica do Seletor de Emojis ---

userSearchInput.addEventListener('input', searchUser);
exitViewAsBtn.addEventListener('click', exitViewingAs);
viewAsUserSearchInput.addEventListener('input', searchUserForViewAs);
sendButton.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});
newGroupBtn.addEventListener('click', () => newGroupModal.classList.remove('hidden'));
closeGroupModalBtn.addEventListener('click', () => newGroupModal.classList.add('hidden'));
cancelGroupBtn.addEventListener('click', () => newGroupModal.classList.add('hidden'));
createGroupBtn.addEventListener('click', createGroup);

document.addEventListener('click', (event) => {
    // Oculta os resultados da busca ao clicar fora
    if (!event.target.closest('#search-results') && event.target !== userSearchInput) {
        searchResultsContainer.classList.add('hidden');
    }

    // Oculta o seletor de emojis ao clicar fora
    if (!emojiPickerContainer.contains(event.target) && !emojiButton.contains(event.target)) {
        emojiPickerContainer.style.display = 'none';
    }

    // Oculta o seletor de emojis de reação ao clicar fora
    if (!reactionEmojiPickerContainer.contains(event.target) && !event.target.classList.contains('add-reaction-btn')) {
        reactionEmojiPickerContainer.style.display = 'none';
    }
});

// Event Listeners para o botão de rolar para o final
chatMessages.addEventListener('scroll', () => {
    if (chatMessages.scrollHeight - chatMessages.clientHeight - chatMessages.scrollTop > 200) {
        scrollToBottomBtn.classList.remove('opacity-0');
    } else {
        scrollToBottomBtn.classList.add('opacity-0');
    }
});

scrollToBottomBtn.addEventListener('click', () => {
    chatMessages.scrollTo({
        top: chatMessages.scrollHeight,
        behavior: 'smooth'
    });
});

// --- AUTHENTICATION & INITIALIZATION ---

// Limpa o chat ativo ao sair da página
window.addEventListener('beforeunload', () => {
    sessionStorage.removeItem('activeChatId');
});

document.addEventListener('DOMContentLoaded', () => {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            if (sessionStorage.getItem('isLoggedIn') === 'true') {
                loadComponents(setupUIListeners);
                initializeChat();
            } else {
                window.location.href = 'login.html';
            }
        } else {
            window.location.href = 'login.html';
        }
    });
});
