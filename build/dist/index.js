/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/reply.ts":
/*!**********************!*\
  !*** ./src/reply.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createReply: () => (/* binding */ createReply)
/* harmony export */ });
function createReply(reply, c) {
    const li = document.createElement('li');
    li.className = c.li;
    li.style.margin = '0 27px';
    const div = li.appendChild(document.createElement('div'));
    div.className = c.div;
    const profile = div.appendChild(document.createElement('a'));
    profile.className = c.profile;
    const profileSpan = profile.appendChild(document.createElement('span'));
    profileSpan.className = 'blind';
    profileSpan.textContent = '유저 썸네일';
    const info = div.appendChild(document.createElement('div'));
    info.className = c.info;
    const nickname = info.appendChild(document.createElement('a'));
    const date = info.appendChild(document.createElement('em'));
    const content = div.appendChild(document.createElement('div'));
    content.className = 'css-6wq60h e1i41bku1';
    const buttons = div.appendChild(document.createElement('div'));
    buttons.className = 'css-1dcwahm e15ke9c50';
    const likeButton = buttons.appendChild(document.createElement('em')).appendChild(document.createElement('a'));
    likeButton.role = 'button';
    likeButton.className = 'like';
    likeButton.append('좋아요', ' ');
    const menuButtonContainer = div.appendChild(document.createElement('div'));
    menuButtonContainer.className = 'css-13q8c66 e12alrlo2';
    const menuButton = menuButtonContainer.appendChild(document.createElement('a'));
    menuButton.href = '/';
    menuButton.role = 'button';
    menuButton.className = 'css-9ktsbr e12alrlo1';
    menuButton.style.display = 'block';
    const menuSpan = menuButton.appendChild(document.createElement('span'));
    menuSpan.className = 'blind';
    menuSpan.textContent = '더보기';
    profile.href = nickname.href = `/profile/${reply.user.id}`;
    nickname.textContent = reply.user.nickname;
    profile.style.backgroundImage = `url("/uploads/${reply.user.profileImage.filename.substring(0, 2)}/${reply.user.profileImage.filename.substring(2, 4)}/${reply.user.profileImage.filename}.${reply.user.profileImage.imageType}"),url("/img/EmptyImage.svg")`;
    const created = new Date(reply.created);
    date.textContent = `${created.getFullYear() % 100}.${(created.getMonth() + 1 + '').padStart(2, '0')}.${(created.getDate() + '').padStart(2, '0')} ・ ${(created.getHours() + '').padStart(2, '0')}:${(created.getMinutes() + '').padStart(2, '0')}`;
    if (reply.blamed || reply.hide) {
        const em = content.appendChild(document.createElement('em'));
        em.className = 'css-1ju08xa e1i41bku0';
        if (reply.hide) {
            em.textContent = '게시물 작성자에 의해 가려진 댓글입니다.';
        }
        else if (reply.blamed) {
            if (reply.blamedBy == 'cleanbot')
                em.textContent = '클린봇이 부적절한 표현을 감지했습니다.';
            else
                em.textContent = '부적절한 표현으로 인해 가려진 댓글입니다.';
        }
        buttons.remove();
    }
    else {
        content.textContent = reply.content;
    }
    likeButton.append(reply.likesLength + '');
    return li;
}


/***/ }),

/***/ "./src/request.ts":
/*!************************!*\
  !*** ./src/request.ts ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createComment: () => (/* binding */ createComment),
/* harmony export */   request: () => (/* binding */ request),
/* harmony export */   selectComments: () => (/* binding */ selectComments)
/* harmony export */ });
/**
 * 원하는 graphql 요청을 보냅니다.
 * @param queryName 요청 쿼리 이름입니다.
 * @param query 요청 쿼리입니다.
 * @param variables 요청할 때 매개변수를 작성합니다.
 */
async function request(queryName, query, variables) {
    const { props: { initialProps: { csrfToken }, pageProps: { initialState: { common: { user } } } } } = __NEXT_DATA__;
    const headers = new Headers({
        'Content-Type': 'application/json',
        'Csrf-Token': csrfToken,
    });
    if (user)
        headers.set('X-Token', user.xToken);
    const res = await fetch('https://playentry.org/graphql/' + queryName, {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables }),
    });
    return res.json();
}
async function selectComments(target) {
    const { data } = await request('SELECT_COMMENTS', 'query SELECT_COMMENTS($pageParam:PageParam,$target:String,$searchAfter:JSON,$likesLength:Int,$groupId:ID){commentList(pageParam:$pageParam,target:$target,searchAfter:$searchAfter,likesLength:$likesLength,groupId:$groupId){total,searchAfter,likesLength,list{id,user{id,nickname,profileImage{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}status{following,follower}description,role,mark{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}content,created,removed,blamed,blamedBy,commentsLength,likesLength,isLike,hide,pinned,image{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}sticker{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}}}', {
        target,
        pageParam: {
            display: 10,
            order: 1,
            sort: 'created',
        },
    });
    return data.commentList;
}
async function createComment(target, content, variables) {
    const { data } = await request('CREATE_COMMENT', 'mutation CREATE_COMMENT($content:String,$image:String,$sticker:ID,$stickerItem:ID,$target:String,$targetSubject:String,$targetType:String,$groupId:ID){createComment(content:$content,image:$image,sticker:$sticker,stickerItem:$stickerItem,target:$target,targetSubject:$targetSubject,targetType:$targetType,groupId:$groupId){warning,comment{id,user{id,nickname,profileImage{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}status{following,follower}description,role,mark{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}content,created,removed,blamed,blamedBy,commentsLength,likesLength,isLike,hide,pinned,image{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}sticker{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}}}', {
        ...variables,
        content,
        target,
        targetSubject: 'comment',
        targetType: 'individual',
    });
    return data.createComment;
}


/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _reply__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reply */ "./src/reply.ts");
/* harmony import */ var _request__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./request */ "./src/request.ts");
/* harmony import */ var _style__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./style */ "./src/style.css");



// 이미 방문한 li를 저장합니다.
const visited = new WeakSet();
// 특정 댓글의 대댓글을 기록해둡니다.
const commentReplyMap = new Map();
// DOM으로 직접 생성한 ul의 대댓글을 저장합니다. 이는 대댓글의 댓글을 조회하기 위해 필요합니다.
const commentListMap = new Map();
function hijackComments(ul) {
    // __reactFiber$로 시작하는 키를 찾습니다.
    const reactFiberKey = Object.keys(ul).find(v => v.startsWith('__reactF'));
    if (!reactFiberKey)
        return;
    // __reactFiber$의 값을 검증합니다.
    const reactFiber = ul[reactFiberKey];
    if (!(reactFiber && typeof reactFiber == 'object' && 'child' in reactFiber &&
        reactFiber.child && typeof reactFiber.child == 'object' && 'pendingProps' in reactFiber.child && 'sibling' in reactFiber.child &&
        Array.isArray(reactFiber.child.pendingProps)))
        return;
    // __reactFiber$를 통해 댓글의 id를 알아냅니다.
    function getCommentRecursive(child) {
        const commentIdList = child.pendingProps.filter((v) => !!(v && typeof v == 'object' && 'props' in v &&
            v.props && typeof v.props == 'object' && 'id' in v.props &&
            typeof v.props.id == 'string')).map(v => [v.props.id, v.props]);
        if (child.sibling && typeof child.sibling == 'object' && 'child' in child.sibling &&
            'pendingProps' in child.sibling && 'sibling' in child.sibling && Array.isArray(child.sibling.pendingProps))
            return commentIdList.concat(getCommentRecursive({
                pendingProps: child.sibling.pendingProps,
                sibling: child.sibling.sibling,
            }));
        else
            return commentIdList;
    }
    const commentIdList = getCommentRecursive({
        pendingProps: reactFiber.child.pendingProps,
        sibling: reactFiber.child.sibling,
    });
    // 댓글의 id 리스트를 [id, 대댓글 Promise] 형태의 엔트리로 바꾸고 commentReplyMap에 추가합니다.
    const replyEntries = commentIdList.map(([id]) => [id, commentReplyMap.get(id) || (0,_request__WEBPACK_IMPORTED_MODULE_1__.selectComments)(id)]);
    for (const [id, promise] of replyEntries)
        commentReplyMap.set(id, promise);
    return commentIdList;
}
// setInterval을 통해 댓글 리스트를 감시합니다. MutationObserver로 감지 시, __reactFiber$ 변경 지연을 감지하지 못합니다.
setInterval(() => document.querySelectorAll('.efmtfub1,.euhmxlr1').forEach(async (ul) => {
    const comments = await commentListMap.get(ul) || hijackComments(ul);
    if (!comments)
        return;
    comments.forEach((value, index) => queryReplyList(ul, value, index));
}));
function queryReplyList(ul, [commentId, reply], index, forceUpdate = false) {
    // ul의 index에 해당하는 li를 찾습니다.
    const li = ul.children[index];
    if (!li || visited.has(li))
        return;
    // 좋아요, 댓글 버튼 목록을 찾습니다.
    const buttons = li.querySelector('.e15ke9c50');
    const likeButton = buttons?.firstElementChild;
    if (!likeButton)
        return;
    // 좋아요 버튼을 복제해서 댓글 버튼을 만듭니다.
    const replyButton = likeButton?.cloneNode(true);
    if (!(replyButton instanceof HTMLElement && replyButton.firstElementChild))
        return;
    visited.add(li);
    // 만약 이미 댓글 버튼이 있다면 삭제합니다.
    if (buttons?.childElementCount > 1)
        buttons.lastChild?.remove();
    // replyButton 내부의 <a role='button' class='like'> 요소의 클래스와 내용을 변경합니다.
    replyButton.firstElementChild.className = 'reply';
    replyButton.firstElementChild.textContent = '답글 0'; // 답글 숫자는 아래의 Promise에 의해 변경될 예정입니다.
    buttons.appendChild(replyButton);
    let rendered = false;
    const replyList = commentReplyMap.get(commentId);
    if (forceUpdate && replyList) {
        commentReplyMap.delete(commentId);
        replyList.then(replyList => {
            if (!replyButton.firstElementChild || rendered)
                return;
            replyButton.firstElementChild.textContent = `답글 ${replyList.total}`;
        });
    }
    const replyPromise = commentReplyMap.get(commentId) || (0,_request__WEBPACK_IMPORTED_MODULE_1__.selectComments)(commentId);
    commentReplyMap.set(commentId, replyPromise);
    replyPromise.then(async (reply) => {
        if (!replyButton.firstElementChild)
            return;
        rendered = true;
        replyButton.firstElementChild.textContent = `답글 ${reply.total}`;
    });
    let commentList = null;
    function closeCommentList(event) {
        event.preventDefault();
        commentList?.remove();
        commentList = null;
    }
    // function 사용 시 호이스팅으로 인해 li가 undefined로 인식될 수 있습니다. 그러므로 const와 화살표 함수를 사용했습니다.
    const openCommentList = async () => {
        if (!ul.parentElement?.parentElement)
            return;
        commentList = createReplyList(ul.parentElement.parentElement, [commentId, replyPromise], closeCommentList, async () => {
            visited.delete(li);
            const list = queryReplyList(ul, [commentId, reply], index, true);
            const prevCommentList = commentList;
            commentList = await list || null;
            prevCommentList?.remove();
        });
        if (forceUpdate)
            await replyPromise;
        if (commentList)
            return li.appendChild(commentList);
    };
    replyButton.firstElementChild.addEventListener('click', event => {
        if (commentList)
            closeCommentList(event);
        else
            openCommentList();
    });
    if (forceUpdate)
        return openCommentList();
}
function createReplyList(commentContainer, [commentId, replyListPromise], closeCommentList, rerender) {
    const replyContainer = commentContainer.cloneNode(true).lastChild;
    if (!(replyContainer instanceof HTMLElement && commentContainer.lastChild instanceof HTMLElement))
        return replyContainer;
    const textarea = replyContainer.querySelector('#Write');
    if (textarea instanceof HTMLTextAreaElement)
        textarea.value = '';
    const ul = replyContainer.firstElementChild;
    if (!ul)
        return replyContainer;
    ul.innerHTML = '';
    const classNames = {
        li: commentContainer.lastChild.querySelector('li').className,
        div: commentContainer.lastChild.querySelector('li>div').className,
        profile: commentContainer.lastChild.querySelector('li>div>a').className,
        info: commentContainer.lastChild.querySelector('li>div>div').className,
    };
    replyListPromise.then(replyList => ul.append(...replyList.list.map(reply => (0,_reply__WEBPACK_IMPORTED_MODULE_0__.createReply)(reply, classNames))));
    commentListMap.set(ul, replyListPromise.then(replyList => replyList.list.map(v => [v.id, v])));
    // SaveInput 호환을 위해 event 클래스를 삭제합니다.
    replyContainer.querySelector('.event')?.classList.remove('event');
    replyContainer.querySelector('.reply_fold,.euhmxlr0')?.addEventListener('click', closeCommentList);
    replyContainer.querySelector('.e13821ld2')?.addEventListener('click', async (event) => {
        event.preventDefault();
        const input = replyContainer.querySelector('#Write');
        if (!(input instanceof HTMLTextAreaElement))
            return;
        await (0,_request__WEBPACK_IMPORTED_MODULE_1__.createComment)(commentId, input.value);
        rerender();
    });
    return replyContainer;
}

})();

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFTTyxTQUFTLFdBQVcsQ0FBQyxLQUFZLEVBQUUsQ0FBYTtJQUNyRCxNQUFNLEVBQUUsR0FBRyxRQUFRLENBQUMsYUFBYSxDQUFDLElBQUksQ0FBQztJQUN2QyxFQUFFLENBQUMsU0FBUyxHQUFHLENBQUMsQ0FBQyxFQUFFO0lBQ25CLEVBQUUsQ0FBQyxLQUFLLENBQUMsTUFBTSxHQUFHLFFBQVE7SUFFMUIsTUFBTSxHQUFHLEdBQUcsRUFBRSxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQ3pELEdBQUcsQ0FBQyxTQUFTLEdBQUcsQ0FBQyxDQUFDLEdBQUc7SUFFckIsTUFBTSxPQUFPLEdBQUcsR0FBRyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzVELE9BQU8sQ0FBQyxTQUFTLEdBQUcsQ0FBQyxDQUFDLE9BQU87SUFFN0IsTUFBTSxXQUFXLEdBQUcsT0FBTyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLE1BQU0sQ0FBQyxDQUFDO0lBQ3ZFLFdBQVcsQ0FBQyxTQUFTLEdBQUcsT0FBTztJQUMvQixXQUFXLENBQUMsV0FBVyxHQUFHLFFBQVE7SUFFbEMsTUFBTSxJQUFJLEdBQUcsR0FBRyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQzNELElBQUksQ0FBQyxTQUFTLEdBQUcsQ0FBQyxDQUFDLElBQUk7SUFFdkIsTUFBTSxRQUFRLEdBQUcsSUFBSSxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzlELE1BQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxXQUFXLENBQUMsUUFBUSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQztJQUUzRCxNQUFNLE9BQU8sR0FBRyxHQUFHLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxhQUFhLENBQUMsS0FBSyxDQUFDLENBQUM7SUFDOUQsT0FBTyxDQUFDLFNBQVMsR0FBRyxzQkFBc0I7SUFFMUMsTUFBTSxPQUFPLEdBQUcsR0FBRyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQzlELE9BQU8sQ0FBQyxTQUFTLEdBQUcsdUJBQXVCO0lBRTNDLE1BQU0sVUFBVSxHQUFHLE9BQU8sQ0FBQyxXQUFXLENBQUMsUUFBUSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQzdHLFVBQVUsQ0FBQyxJQUFJLEdBQUcsUUFBUTtJQUMxQixVQUFVLENBQUMsU0FBUyxHQUFHLE1BQU07SUFDN0IsVUFBVSxDQUFDLE1BQU0sQ0FBQyxLQUFLLEVBQUUsR0FBRyxDQUFDO0lBRTdCLE1BQU0sbUJBQW1CLEdBQUcsR0FBRyxDQUFDLFdBQVcsQ0FBQyxRQUFRLENBQUMsYUFBYSxDQUFDLEtBQUssQ0FBQyxDQUFDO0lBQzFFLG1CQUFtQixDQUFDLFNBQVMsR0FBRyx1QkFBdUI7SUFFdkQsTUFBTSxVQUFVLEdBQUcsbUJBQW1CLENBQUMsV0FBVyxDQUFDLFFBQVEsQ0FBQyxhQUFhLENBQUMsR0FBRyxDQUFDLENBQUM7SUFDL0UsVUFBVSxDQUFDLElBQUksR0FBRyxHQUFHO0lBQ3JCLFVBQVUsQ0FBQyxJQUFJLEdBQUcsUUFBUTtJQUMxQixVQUFVLENBQUMsU0FBUyxHQUFHLHNCQUFzQjtJQUM3QyxVQUFVLENBQUMsS0FBSyxDQUFDLE9BQU8sR0FBRyxPQUFPO0lBRWxDLE1BQU0sUUFBUSxHQUFHLFVBQVUsQ0FBQyxXQUFXLENBQUMsUUFBUSxDQUFDLGFBQWEsQ0FBQyxNQUFNLENBQUMsQ0FBQztJQUN2RSxRQUFRLENBQUMsU0FBUyxHQUFHLE9BQU87SUFDNUIsUUFBUSxDQUFDLFdBQVcsR0FBRyxLQUFLO0lBRTVCLE9BQU8sQ0FBQyxJQUFJLEdBQUcsUUFBUSxDQUFDLElBQUksR0FBRyxZQUFZLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFO0lBQzFELFFBQVEsQ0FBQyxXQUFXLEdBQUcsS0FBSyxDQUFDLElBQUksQ0FBQyxRQUFRO0lBQzFDLE9BQU8sQ0FBQyxLQUFLLENBQUMsZUFBZSxHQUFHLGlCQUFpQixLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLENBQUMsU0FBUyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsSUFBSSxLQUFLLENBQUMsSUFBSSxDQUFDLFlBQVksQ0FBQyxRQUFRLElBQUksS0FBSyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsU0FBUywrQkFBK0I7SUFFN1AsTUFBTSxPQUFPLEdBQUcsSUFBSSxJQUFJLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQztJQUN2QyxJQUFJLENBQUMsV0FBVyxHQUFHLEdBQUcsT0FBTyxDQUFDLFdBQVcsRUFBRSxHQUFHLEdBQUcsSUFBSSxDQUFDLE9BQU8sQ0FBQyxRQUFRLEVBQUUsR0FBRyxDQUFDLEdBQUcsRUFBRSxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQyxRQUFRLENBQUMsQ0FBQyxFQUFFLEdBQUcsQ0FBQyxNQUFNLENBQUMsT0FBTyxDQUFDLFFBQVEsRUFBRSxHQUFHLEVBQUUsQ0FBQyxDQUFDLFFBQVEsQ0FBQyxDQUFDLEVBQUUsR0FBRyxDQUFDLElBQUksQ0FBQyxPQUFPLENBQUMsVUFBVSxFQUFFLEdBQUcsRUFBRSxDQUFDLENBQUMsUUFBUSxDQUFDLENBQUMsRUFBRSxHQUFHLENBQUMsRUFBRTtJQUVsUCxJQUFJLEtBQUssQ0FBQyxNQUFNLElBQUksS0FBSyxDQUFDLElBQUksRUFBRSxDQUFDO1FBQy9CLE1BQU0sRUFBRSxHQUFHLE9BQU8sQ0FBQyxXQUFXLENBQUMsUUFBUSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUM1RCxFQUFFLENBQUMsU0FBUyxHQUFHLHVCQUF1QjtRQUV0QyxJQUFJLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQztZQUNmLEVBQUUsQ0FBQyxXQUFXLEdBQUcsd0JBQXdCO1FBQzNDLENBQUM7YUFBTSxJQUFJLEtBQUssQ0FBQyxNQUFNLEVBQUUsQ0FBQztZQUN4QixJQUFJLEtBQUssQ0FBQyxRQUFRLElBQUksVUFBVTtnQkFBRSxFQUFFLENBQUMsV0FBVyxHQUFHLHVCQUF1Qjs7Z0JBQ3JFLEVBQUUsQ0FBQyxXQUFXLEdBQUcseUJBQXlCO1FBQ2pELENBQUM7UUFFRCxPQUFPLENBQUMsTUFBTSxFQUFFO0lBQ2xCLENBQUM7U0FBTSxDQUFDO1FBQ04sT0FBTyxDQUFDLFdBQVcsR0FBRyxLQUFLLENBQUMsT0FBTztJQUNyQyxDQUFDO0lBRUQsVUFBVSxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsV0FBVyxHQUFHLEVBQUUsQ0FBQztJQUV6QyxPQUFPLEVBQUU7QUFDWCxDQUFDOzs7Ozs7Ozs7Ozs7Ozs7OztBQzVERDs7Ozs7R0FLRztBQUNJLEtBQUssVUFBVSxPQUFPLENBQUMsU0FBaUIsRUFBRSxLQUFhLEVBQUUsU0FBYztJQUM1RSxNQUFNLEVBQUUsS0FBSyxFQUFFLEVBQUUsWUFBWSxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsU0FBUyxFQUFFLEVBQUUsWUFBWSxFQUFFLEVBQUUsTUFBTSxFQUFFLEVBQUUsSUFBSSxFQUFFLEVBQUUsRUFBRSxFQUFFLEVBQUUsR0FBRyxhQUFhO0lBQ25ILE1BQU0sT0FBTyxHQUFHLElBQUksT0FBTyxDQUFDO1FBQzFCLGNBQWMsRUFBRSxrQkFBa0I7UUFDbEMsWUFBWSxFQUFFLFNBQVM7S0FDeEIsQ0FBQztJQUNGLElBQUksSUFBSTtRQUFFLE9BQU8sQ0FBQyxHQUFHLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxNQUFNLENBQUM7SUFDN0MsTUFBTSxHQUFHLEdBQUcsTUFBTSxLQUFLLENBQUMsZ0NBQWdDLEdBQUcsU0FBUyxFQUFFO1FBQ3BFLE1BQU0sRUFBRSxNQUFNO1FBQ2QsT0FBTztRQUNQLElBQUksRUFBRSxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsS0FBSyxFQUFFLFNBQVMsRUFBRSxDQUFDO0tBQzNDLENBQUM7SUFDRixPQUFPLEdBQUcsQ0FBQyxJQUFJLEVBQUU7QUFDbkIsQ0FBQztBQU9NLEtBQUssVUFBVSxjQUFjLENBQUMsTUFBYztJQUNqRCxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsTUFBTSxPQUFPLENBQUMsaUJBQWlCLEVBQUUsdzBCQUF3MEIsRUFBRTtRQUMxM0IsTUFBTTtRQUNOLFNBQVMsRUFBRTtZQUNULE9BQU8sRUFBRSxFQUFFO1lBQ1gsS0FBSyxFQUFFLENBQUM7WUFDUixJQUFJLEVBQUUsU0FBUztTQUNoQjtLQUNGLENBQUM7SUFDRixPQUFPLElBQUksQ0FBQyxXQUFXO0FBQ3pCLENBQUM7QUFFTSxLQUFLLFVBQVUsYUFBYSxDQUFDLE1BQWMsRUFBRSxPQUFlLEVBQUUsU0FLcEU7SUFDQyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsTUFBTSxPQUFPLENBQUMsZ0JBQWdCLEVBQUUseTVCQUF5NUIsRUFBRTtRQUMxOEIsR0FBRyxTQUFTO1FBQ1osT0FBTztRQUNQLE1BQU07UUFDTixhQUFhLEVBQUUsU0FBUztRQUN4QixVQUFVLEVBQUUsWUFBWTtLQUN6QixDQUFDO0lBQ0YsT0FBTyxJQUFJLENBQUMsYUFBYTtBQUMzQixDQUFDOzs7Ozs7Ozs7Ozs7QUN4RUQ7Ozs7Ozs7VUNBQTtVQUNBOztVQUVBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBO1VBQ0E7VUFDQTtVQUNBOztVQUVBO1VBQ0E7O1VBRUE7VUFDQTtVQUNBOzs7OztXQ3RCQTtXQUNBO1dBQ0E7V0FDQTtXQUNBLHlDQUF5Qyx3Q0FBd0M7V0FDakY7V0FDQTtXQUNBLEU7Ozs7O1dDUEEsd0Y7Ozs7O1dDQUE7V0FDQTtXQUNBO1dBQ0EsdURBQXVELGlCQUFpQjtXQUN4RTtXQUNBLGdEQUFnRCxhQUFhO1dBQzdELEU7Ozs7Ozs7Ozs7Ozs7O0FDTnNEO0FBQ2lDO0FBQ3ZFO0FBRWhCLG9CQUFvQjtBQUNwQixNQUFNLE9BQU8sR0FBRyxJQUFJLE9BQU8sRUFBVztBQUV0QyxzQkFBc0I7QUFDdEIsTUFBTSxlQUFlLEdBQUcsSUFBSSxHQUFHLEVBQWdDO0FBRS9ELDBEQUEwRDtBQUMxRCxNQUFNLGNBQWMsR0FBRyxJQUFJLEdBQUcsRUFBdUM7QUFPckUsU0FBUyxjQUFjLENBQUMsRUFBVTtJQUNoQywrQkFBK0I7SUFDL0IsTUFBTSxhQUFhLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUMsVUFBVSxDQUFDLFVBQVUsQ0FBQyxDQUFDO0lBQ3pFLElBQUksQ0FBQyxhQUFhO1FBQUUsT0FBTTtJQUUxQiwyQkFBMkI7SUFDM0IsTUFBTSxVQUFVLEdBQUksRUFBNEMsQ0FBQyxhQUFhLENBQUM7SUFDL0UsSUFBSSxDQUFDLENBQ0gsVUFBVSxJQUFJLE9BQU8sVUFBVSxJQUFJLFFBQVEsSUFBSSxPQUFPLElBQUksVUFBVTtRQUNwRSxVQUFVLENBQUMsS0FBSyxJQUFJLE9BQU8sVUFBVSxDQUFDLEtBQUssSUFBSSxRQUFRLElBQUksY0FBYyxJQUFJLFVBQVUsQ0FBQyxLQUFLLElBQUksU0FBUyxJQUFJLFVBQVUsQ0FBQyxLQUFLO1FBQzlILEtBQUssQ0FBQyxPQUFPLENBQUMsVUFBVSxDQUFDLEtBQUssQ0FBQyxZQUFZLENBQUMsQ0FDN0M7UUFBRSxPQUFNO0lBRVQsbUNBQW1DO0lBQ25DLFNBQVMsbUJBQW1CLENBQUMsS0FBaUI7UUFDNUMsTUFBTSxhQUFhLEdBQUcsS0FBSyxDQUFDLFlBQVksQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFVLEVBQXlCLEVBQUUsQ0FBQyxDQUFDLENBQUMsQ0FDdkYsQ0FBQyxJQUFJLE9BQU8sQ0FBQyxJQUFJLFFBQVEsSUFBSSxPQUFPLElBQUksQ0FBQztZQUN6QyxDQUFDLENBQUMsS0FBSyxJQUFJLE9BQU8sQ0FBQyxDQUFDLEtBQUssSUFBSSxRQUFRLElBQUksSUFBSSxJQUFJLENBQUMsQ0FBQyxLQUFLO1lBQ3hELE9BQU8sQ0FBQyxDQUFDLEtBQUssQ0FBQyxFQUFFLElBQUksUUFBUSxDQUM5QixDQUFDLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsS0FBSyxDQUFVLENBQUM7UUFFM0MsSUFDRSxLQUFLLENBQUMsT0FBTyxJQUFJLE9BQU8sS0FBSyxDQUFDLE9BQU8sSUFBSSxRQUFRLElBQUksT0FBTyxJQUFJLEtBQUssQ0FBQyxPQUFPO1lBQzdFLGNBQWMsSUFBSSxLQUFLLENBQUMsT0FBTyxJQUFJLFNBQVMsSUFBSSxLQUFLLENBQUMsT0FBTyxJQUFJLEtBQUssQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBQyxZQUFZLENBQUM7WUFDMUcsT0FBTyxhQUFhLENBQUMsTUFBTSxDQUFDLG1CQUFtQixDQUFDO2dCQUNoRCxZQUFZLEVBQUUsS0FBSyxDQUFDLE9BQU8sQ0FBQyxZQUFZO2dCQUN4QyxPQUFPLEVBQUUsS0FBSyxDQUFDLE9BQU8sQ0FBQyxPQUFPO2FBQy9CLENBQUMsQ0FBQzs7WUFDRSxPQUFPLGFBQWE7SUFDM0IsQ0FBQztJQUVELE1BQU0sYUFBYSxHQUFHLG1CQUFtQixDQUFDO1FBQ3hDLFlBQVksRUFBRSxVQUFVLENBQUMsS0FBSyxDQUFDLFlBQVk7UUFDM0MsT0FBTyxFQUFFLFVBQVUsQ0FBQyxLQUFLLENBQUMsT0FBTztLQUNsQyxDQUFDO0lBRUYscUVBQXFFO0lBQ3JFLE1BQU0sWUFBWSxHQUFHLGFBQWEsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxDQUFDLEVBQUUsRUFBRSxlQUFlLENBQUMsR0FBRyxDQUFDLEVBQUUsQ0FBQyxJQUFJLHdEQUFjLENBQUMsRUFBRSxDQUFDLENBQVUsQ0FBQztJQUM5RyxLQUFLLE1BQU0sQ0FBQyxFQUFFLEVBQUUsT0FBTyxDQUFDLElBQUksWUFBWTtRQUFFLGVBQWUsQ0FBQyxHQUFHLENBQUMsRUFBRSxFQUFFLE9BQU8sQ0FBQztJQUUxRSxPQUFPLGFBQWE7QUFDdEIsQ0FBQztBQUVELHlGQUF5RjtBQUN6RixXQUFXLENBQUMsR0FBRyxFQUFFLENBQUMsUUFBUSxDQUFDLGdCQUFnQixDQUFDLHFCQUFxQixDQUFDLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBQyxFQUFFLEVBQUMsRUFBRTtJQUNwRixNQUFNLFFBQVEsR0FBRyxNQUFNLGNBQWMsQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDLElBQUksY0FBYyxDQUFDLEVBQUUsQ0FBQztJQUNuRSxJQUFJLENBQUMsUUFBUTtRQUFFLE9BQU07SUFDckIsUUFBUSxDQUFDLE9BQU8sQ0FBQyxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsRUFBRSxDQUFDLGNBQWMsQ0FBQyxFQUFFLEVBQUUsS0FBSyxFQUFFLEtBQUssQ0FBQyxDQUFDO0FBQ3RFLENBQUMsQ0FBQyxDQUFDO0FBSUgsU0FBUyxjQUFjLENBQUMsRUFBVyxFQUFFLENBQUMsU0FBUyxFQUFFLEtBQUssQ0FBMkIsRUFBRSxLQUFhLEVBQUUsV0FBVyxHQUFHLEtBQUs7SUFDbkgsNEJBQTRCO0lBQzVCLE1BQU0sRUFBRSxHQUFHLEVBQUUsQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDO0lBQzdCLElBQUksQ0FBQyxFQUFFLElBQUksT0FBTyxDQUFDLEdBQUcsQ0FBQyxFQUFFLENBQUM7UUFBRSxPQUFNO0lBRWxDLHVCQUF1QjtJQUN2QixNQUFNLE9BQU8sR0FBRyxFQUFFLENBQUMsYUFBYSxDQUFDLFlBQVksQ0FBQztJQUM5QyxNQUFNLFVBQVUsR0FBRyxPQUFPLEVBQUUsaUJBQWlCO0lBQzdDLElBQUksQ0FBQyxVQUFVO1FBQUUsT0FBTTtJQUV2Qiw0QkFBNEI7SUFDNUIsTUFBTSxXQUFXLEdBQUcsVUFBVSxFQUFFLFNBQVMsQ0FBQyxJQUFJLENBQUM7SUFDL0MsSUFBSSxDQUFDLENBQUMsV0FBVyxZQUFZLFdBQVcsSUFBSSxXQUFXLENBQUMsaUJBQWlCLENBQUM7UUFBRSxPQUFNO0lBRWxGLE9BQU8sQ0FBQyxHQUFHLENBQUMsRUFBRSxDQUFDO0lBRWYsMEJBQTBCO0lBQzFCLElBQUksT0FBTyxFQUFFLGlCQUFpQixHQUFHLENBQUM7UUFBRSxPQUFPLENBQUMsU0FBUyxFQUFFLE1BQU0sRUFBRTtJQUUvRCxxRUFBcUU7SUFDckUsV0FBVyxDQUFDLGlCQUFpQixDQUFDLFNBQVMsR0FBRyxPQUFPO0lBQ2pELFdBQVcsQ0FBQyxpQkFBaUIsQ0FBQyxXQUFXLEdBQUcsTUFBTSxFQUFDLG9DQUFvQztJQUN2RixPQUFPLENBQUMsV0FBVyxDQUFDLFdBQVcsQ0FBQztJQUVoQyxJQUFJLFFBQVEsR0FBRyxLQUFLO0lBQ3BCLE1BQU0sU0FBUyxHQUFHLGVBQWUsQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDO0lBQ2hELElBQUksV0FBVyxJQUFJLFNBQVMsRUFBRSxDQUFDO1FBQzdCLGVBQWUsQ0FBQyxNQUFNLENBQUMsU0FBUyxDQUFDO1FBQ2pDLFNBQVMsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUU7WUFDekIsSUFBSSxDQUFDLFdBQVcsQ0FBQyxpQkFBaUIsSUFBSSxRQUFRO2dCQUFFLE9BQU07WUFDdEQsV0FBVyxDQUFDLGlCQUFpQixDQUFDLFdBQVcsR0FBRyxNQUFNLFNBQVMsQ0FBQyxLQUFLLEVBQUU7UUFDckUsQ0FBQyxDQUFDO0lBQ0osQ0FBQztJQUVELE1BQU0sWUFBWSxHQUFHLGVBQWUsQ0FBQyxHQUFHLENBQUMsU0FBUyxDQUFDLElBQUksd0RBQWMsQ0FBQyxTQUFTLENBQUM7SUFDaEYsZUFBZSxDQUFDLEdBQUcsQ0FBQyxTQUFTLEVBQUUsWUFBWSxDQUFDO0lBQzVDLFlBQVksQ0FBQyxJQUFJLENBQUMsS0FBSyxFQUFDLEtBQUssRUFBQyxFQUFFO1FBQzlCLElBQUksQ0FBQyxXQUFXLENBQUMsaUJBQWlCO1lBQUUsT0FBTTtRQUMxQyxRQUFRLEdBQUcsSUFBSTtRQUNmLFdBQVcsQ0FBQyxpQkFBaUIsQ0FBQyxXQUFXLEdBQUcsTUFBTSxLQUFLLENBQUMsS0FBSyxFQUFFO0lBQ2pFLENBQUMsQ0FBQztJQUVGLElBQUksV0FBVyxHQUFxQixJQUFJO0lBRXhDLFNBQVMsZ0JBQWdCLENBQUMsS0FBWTtRQUNwQyxLQUFLLENBQUMsY0FBYyxFQUFFO1FBQ3RCLFdBQVcsRUFBRSxNQUFNLEVBQUU7UUFDckIsV0FBVyxHQUFHLElBQUk7SUFDcEIsQ0FBQztJQUVELGlGQUFpRjtJQUNqRixNQUFNLGVBQWUsR0FBRyxLQUFLLElBQUksRUFBRTtRQUNqQyxJQUFJLENBQUMsRUFBRSxDQUFDLGFBQWEsRUFBRSxhQUFhO1lBQUUsT0FBTTtRQUM1QyxXQUFXLEdBQUcsZUFBZSxDQUFDLEVBQUUsQ0FBQyxhQUFhLENBQUMsYUFBYSxFQUFFLENBQUMsU0FBUyxFQUFFLFlBQVksQ0FBQyxFQUFFLGdCQUFnQixFQUFFLEtBQUssSUFBSSxFQUFFO1lBQ3BILE9BQU8sQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDO1lBRWxCLE1BQU0sSUFBSSxHQUFHLGNBQWMsQ0FBQyxFQUFFLEVBQUUsQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDLEVBQUUsS0FBSyxFQUFFLElBQUksQ0FBQztZQUNoRSxNQUFNLGVBQWUsR0FBRyxXQUFXO1lBQ25DLFdBQVcsR0FBRyxNQUFNLElBQUksSUFBSSxJQUFJO1lBQ2hDLGVBQWUsRUFBRSxNQUFNLEVBQUU7UUFDM0IsQ0FBQyxDQUFDO1FBQ0YsSUFBSSxXQUFXO1lBQUUsTUFBTSxZQUFZO1FBQ25DLElBQUksV0FBVztZQUFFLE9BQU8sRUFBRSxDQUFDLFdBQVcsQ0FBQyxXQUFXLENBQUM7SUFDckQsQ0FBQztJQUVELFdBQVcsQ0FBQyxpQkFBaUIsQ0FBQyxnQkFBZ0IsQ0FBQyxPQUFPLEVBQUUsS0FBSyxDQUFDLEVBQUU7UUFDOUQsSUFBSSxXQUFXO1lBQUUsZ0JBQWdCLENBQUMsS0FBSyxDQUFDOztZQUNuQyxlQUFlLEVBQUU7SUFDeEIsQ0FBQyxDQUFDO0lBRUYsSUFBSSxXQUFXO1FBQUUsT0FBTyxlQUFlLEVBQUU7QUFDM0MsQ0FBQztBQUVELFNBQVMsZUFBZSxDQUFDLGdCQUE2QixFQUFFLENBQUMsU0FBUyxFQUFFLGdCQUFnQixDQUFpQyxFQUFFLGdCQUF3QyxFQUFFLFFBQW9CO0lBQ25MLE1BQU0sY0FBYyxHQUFHLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxTQUFTO0lBQ2pFLElBQUksQ0FBQyxDQUFDLGNBQWMsWUFBWSxXQUFXLElBQUksZ0JBQWdCLENBQUMsU0FBUyxZQUFZLFdBQVcsQ0FBQztRQUFFLE9BQU8sY0FBYztJQUV4SCxNQUFNLFFBQVEsR0FBRyxjQUFjLENBQUMsYUFBYSxDQUFDLFFBQVEsQ0FBQztJQUN2RCxJQUFJLFFBQVEsWUFBWSxtQkFBbUI7UUFBRSxRQUFRLENBQUMsS0FBSyxHQUFHLEVBQUU7SUFFaEUsTUFBTSxFQUFFLEdBQUcsY0FBYyxDQUFDLGlCQUFpQjtJQUMzQyxJQUFJLENBQUMsRUFBRTtRQUFFLE9BQU8sY0FBYztJQUM5QixFQUFFLENBQUMsU0FBUyxHQUFHLEVBQUU7SUFFakIsTUFBTSxVQUFVLEdBQWU7UUFDN0IsRUFBRSxFQUFFLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxhQUFhLENBQUMsSUFBSSxDQUFFLENBQUMsU0FBUztRQUM3RCxHQUFHLEVBQUUsZ0JBQWdCLENBQUMsU0FBUyxDQUFDLGFBQWEsQ0FBQyxRQUFRLENBQUUsQ0FBQyxTQUFTO1FBQ2xFLE9BQU8sRUFBRSxnQkFBZ0IsQ0FBQyxTQUFTLENBQUMsYUFBYSxDQUFDLFVBQVUsQ0FBRSxDQUFDLFNBQVM7UUFDeEUsSUFBSSxFQUFFLGdCQUFnQixDQUFDLFNBQVMsQ0FBQyxhQUFhLENBQUMsWUFBWSxDQUFFLENBQUMsU0FBUztLQUN4RTtJQUVELGdCQUFnQixDQUFDLElBQUksQ0FBQyxTQUFTLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxNQUFNLENBQUMsR0FBRyxTQUFTLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUMsRUFBRSxDQUFDLG1EQUFXLENBQUMsS0FBSyxFQUFFLFVBQVUsQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUM3RyxjQUFjLENBQUMsR0FBRyxDQUFDLEVBQUUsRUFBRSxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDLEVBQUUsQ0FBQyxTQUFTLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUUsRUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFFOUYscUNBQXFDO0lBQ3JDLGNBQWMsQ0FBQyxhQUFhLENBQUMsUUFBUSxDQUFDLEVBQUUsU0FBUyxDQUFDLE1BQU0sQ0FBQyxPQUFPLENBQUM7SUFFakUsY0FBYyxDQUFDLGFBQWEsQ0FBQyx1QkFBdUIsQ0FBQyxFQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxnQkFBZ0IsQ0FBQztJQUNsRyxjQUFjLENBQUMsYUFBYSxDQUFDLFlBQVksQ0FBQyxFQUFFLGdCQUFnQixDQUFDLE9BQU8sRUFBRSxLQUFLLEVBQUMsS0FBSyxFQUFDLEVBQUU7UUFDbEYsS0FBSyxDQUFDLGNBQWMsRUFBRTtRQUN0QixNQUFNLEtBQUssR0FBRyxjQUFjLENBQUMsYUFBYSxDQUFDLFFBQVEsQ0FBQztRQUNwRCxJQUFJLENBQUMsQ0FBQyxLQUFLLFlBQVksbUJBQW1CLENBQUM7WUFBRSxPQUFNO1FBQ25ELE1BQU0sdURBQWEsQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDLEtBQUssQ0FBQztRQUMzQyxRQUFRLEVBQUU7SUFDWixDQUFDLENBQUM7SUFFRixPQUFPLGNBQWM7QUFDdkIsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC8uL3NyYy9yZXBseS50cyIsIndlYnBhY2s6Ly9jb21tZW50LWluLWNvbW1lbnQvLi9zcmMvcmVxdWVzdC50cyIsIndlYnBhY2s6Ly9jb21tZW50LWluLWNvbW1lbnQvLi9zcmMvc3R5bGUuY3NzIiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9jb21tZW50LWluLWNvbW1lbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC8uL3NyYy9pbmRleC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IFJlcGx5IH0gZnJvbSAnLi9yZXF1ZXN0J1xuXG5leHBvcnQgaW50ZXJmYWNlIENsYXNzTmFtZXMge1xuICBsaTogc3RyaW5nXG4gIGRpdjogc3RyaW5nXG4gIHByb2ZpbGU6IHN0cmluZ1xuICBpbmZvOiBzdHJpbmdcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVJlcGx5KHJlcGx5OiBSZXBseSwgYzogQ2xhc3NOYW1lcykge1xuICBjb25zdCBsaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2xpJylcbiAgbGkuY2xhc3NOYW1lID0gYy5saVxuICBsaS5zdHlsZS5tYXJnaW4gPSAnMCAyN3B4J1xuXG4gIGNvbnN0IGRpdiA9IGxpLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpKVxuICBkaXYuY2xhc3NOYW1lID0gYy5kaXZcblxuICBjb25zdCBwcm9maWxlID0gZGl2LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKSlcbiAgcHJvZmlsZS5jbGFzc05hbWUgPSBjLnByb2ZpbGVcblxuICBjb25zdCBwcm9maWxlU3BhbiA9IHByb2ZpbGUuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpKVxuICBwcm9maWxlU3Bhbi5jbGFzc05hbWUgPSAnYmxpbmQnXG4gIHByb2ZpbGVTcGFuLnRleHRDb250ZW50ID0gJ+ycoOyggCDsjbjrhKTsnbwnXG5cbiAgY29uc3QgaW5mbyA9IGRpdi5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKSlcbiAgaW5mby5jbGFzc05hbWUgPSBjLmluZm9cblxuICBjb25zdCBuaWNrbmFtZSA9IGluZm8uYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpKVxuICBjb25zdCBkYXRlID0gaW5mby5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdlbScpKVxuXG4gIGNvbnN0IGNvbnRlbnQgPSBkaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JykpXG4gIGNvbnRlbnQuY2xhc3NOYW1lID0gJ2Nzcy02d3E2MGggZTFpNDFia3UxJ1xuXG4gIGNvbnN0IGJ1dHRvbnMgPSBkaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JykpXG4gIGJ1dHRvbnMuY2xhc3NOYW1lID0gJ2Nzcy0xZGN3YWhtIGUxNWtlOWM1MCdcblxuICBjb25zdCBsaWtlQnV0dG9uID0gYnV0dG9ucy5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdlbScpKS5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJykpXG4gIGxpa2VCdXR0b24ucm9sZSA9ICdidXR0b24nXG4gIGxpa2VCdXR0b24uY2xhc3NOYW1lID0gJ2xpa2UnXG4gIGxpa2VCdXR0b24uYXBwZW5kKCfsoovslYTsmpQnLCAnICcpXG5cbiAgY29uc3QgbWVudUJ1dHRvbkNvbnRhaW5lciA9IGRpdi5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKSlcbiAgbWVudUJ1dHRvbkNvbnRhaW5lci5jbGFzc05hbWUgPSAnY3NzLTEzcThjNjYgZTEyYWxybG8yJ1xuXG4gIGNvbnN0IG1lbnVCdXR0b24gPSBtZW51QnV0dG9uQ29udGFpbmVyLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKSlcbiAgbWVudUJ1dHRvbi5ocmVmID0gJy8nXG4gIG1lbnVCdXR0b24ucm9sZSA9ICdidXR0b24nXG4gIG1lbnVCdXR0b24uY2xhc3NOYW1lID0gJ2Nzcy05a3RzYnIgZTEyYWxybG8xJ1xuICBtZW51QnV0dG9uLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snXG5cbiAgY29uc3QgbWVudVNwYW4gPSBtZW51QnV0dG9uLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKSlcbiAgbWVudVNwYW4uY2xhc3NOYW1lID0gJ2JsaW5kJ1xuICBtZW51U3Bhbi50ZXh0Q29udGVudCA9ICfrjZTrs7TquLAnXG5cbiAgcHJvZmlsZS5ocmVmID0gbmlja25hbWUuaHJlZiA9IGAvcHJvZmlsZS8ke3JlcGx5LnVzZXIuaWR9YFxuICBuaWNrbmFtZS50ZXh0Q29udGVudCA9IHJlcGx5LnVzZXIubmlja25hbWVcbiAgcHJvZmlsZS5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBgdXJsKFwiL3VwbG9hZHMvJHtyZXBseS51c2VyLnByb2ZpbGVJbWFnZS5maWxlbmFtZS5zdWJzdHJpbmcoMCwgMil9LyR7cmVwbHkudXNlci5wcm9maWxlSW1hZ2UuZmlsZW5hbWUuc3Vic3RyaW5nKDIsIDQpfS8ke3JlcGx5LnVzZXIucHJvZmlsZUltYWdlLmZpbGVuYW1lfS4ke3JlcGx5LnVzZXIucHJvZmlsZUltYWdlLmltYWdlVHlwZX1cIiksdXJsKFwiL2ltZy9FbXB0eUltYWdlLnN2Z1wiKWBcblxuICBjb25zdCBjcmVhdGVkID0gbmV3IERhdGUocmVwbHkuY3JlYXRlZClcbiAgZGF0ZS50ZXh0Q29udGVudCA9IGAke2NyZWF0ZWQuZ2V0RnVsbFllYXIoKSAlIDEwMH0uJHsoY3JlYXRlZC5nZXRNb250aCgpICsgMSArICcnKS5wYWRTdGFydCgyLCAnMCcpfS4keyhjcmVhdGVkLmdldERhdGUoKSArICcnKS5wYWRTdGFydCgyLCAnMCcpfSDjg7sgJHsoY3JlYXRlZC5nZXRIb3VycygpICsgJycpLnBhZFN0YXJ0KDIsICcwJyl9OiR7KGNyZWF0ZWQuZ2V0TWludXRlcygpICsgJycpLnBhZFN0YXJ0KDIsICcwJyl9YFxuXG4gIGlmIChyZXBseS5ibGFtZWQgfHwgcmVwbHkuaGlkZSkge1xuICAgIGNvbnN0IGVtID0gY29udGVudC5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdlbScpKVxuICAgIGVtLmNsYXNzTmFtZSA9ICdjc3MtMWp1MDh4YSBlMWk0MWJrdTAnXG5cbiAgICBpZiAocmVwbHkuaGlkZSkge1xuICAgICAgZW0udGV4dENvbnRlbnQgPSAn6rKM7Iuc66y8IOyekeyEseyekOyXkCDsnZjtlbQg6rCA66Ck7KeEIOuMk+q4gOyeheuLiOuLpC4nXG4gICAgfSBlbHNlIGlmIChyZXBseS5ibGFtZWQpIHtcbiAgICAgIGlmIChyZXBseS5ibGFtZWRCeSA9PSAnY2xlYW5ib3QnKSBlbS50ZXh0Q29udGVudCA9ICftgbTrprDrtIfsnbQg67aA7KCB7KCI7ZWcIO2RnO2YhOydhCDqsJDsp4DtlojsirXri4jri6QuJ1xuICAgICAgZWxzZSBlbS50ZXh0Q29udGVudCA9ICfrtoDsoIHsoIjtlZwg7ZGc7ZiE7Jy866GcIOyduO2VtCDqsIDroKTsp4Qg64yT6riA7J6F64uI64ukLidcbiAgICB9XG5cbiAgICBidXR0b25zLnJlbW92ZSgpXG4gIH0gZWxzZSB7XG4gICAgY29udGVudC50ZXh0Q29udGVudCA9IHJlcGx5LmNvbnRlbnRcbiAgfVxuXG4gIGxpa2VCdXR0b24uYXBwZW5kKHJlcGx5Lmxpa2VzTGVuZ3RoICsgJycpXG5cbiAgcmV0dXJuIGxpXG59XG4iLCJkZWNsYXJlIGdsb2JhbCB7XG4gIG5hbWVzcGFjZSBfX05FWFRfREFUQV9fIHtcbiAgICBuYW1lc3BhY2UgcHJvcHMge1xuICAgICAgbmFtZXNwYWNlIGluaXRpYWxQcm9wcyB7XG4gICAgICAgIGNvbnN0IGNzcmZUb2tlbjogc3RyaW5nXG4gICAgICB9XG4gICAgICBuYW1lc3BhY2UgcGFnZVByb3BzIHtcbiAgICAgICAgbmFtZXNwYWNlIGluaXRpYWxTdGF0ZSB7XG4gICAgICAgICAgbmFtZXNwYWNlIGNvbW1vbiB7XG4gICAgICAgICAgICBjb25zdCB1c2VyOiB7XG4gICAgICAgICAgICAgIHhUb2tlbjogc3RyaW5nXG4gICAgICAgICAgICB9IHwgbnVsbFxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuXG5cbi8qKlxuICog7JuQ7ZWY64qUIGdyYXBocWwg7JqU7LKt7J2EIOuztOuDheuLiOuLpC5cbiAqIEBwYXJhbSBxdWVyeU5hbWUg7JqU7LKtIOy/vOumrCDsnbTrpoTsnoXri4jri6QuXG4gKiBAcGFyYW0gcXVlcnkg7JqU7LKtIOy/vOumrOyeheuLiOuLpC5cbiAqIEBwYXJhbSB2YXJpYWJsZXMg7JqU7LKt7ZWgIOuVjCDrp6TqsJzrs4DsiJjrpbwg7J6R7ISx7ZWp64uI64ukLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVxdWVzdChxdWVyeU5hbWU6IHN0cmluZywgcXVlcnk6IHN0cmluZywgdmFyaWFibGVzOiBhbnkpOiBQcm9taXNlPHsgZGF0YTogYW55IH0+IHtcbiAgY29uc3QgeyBwcm9wczogeyBpbml0aWFsUHJvcHM6IHsgY3NyZlRva2VuIH0sIHBhZ2VQcm9wczogeyBpbml0aWFsU3RhdGU6IHsgY29tbW9uOiB7IHVzZXIgfSB9IH0gfSB9ID0gX19ORVhUX0RBVEFfX1xuICBjb25zdCBoZWFkZXJzID0gbmV3IEhlYWRlcnMoe1xuICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgJ0NzcmYtVG9rZW4nOiBjc3JmVG9rZW4sXG4gIH0pXG4gIGlmICh1c2VyKSBoZWFkZXJzLnNldCgnWC1Ub2tlbicsIHVzZXIueFRva2VuKVxuICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnaHR0cHM6Ly9wbGF5ZW50cnkub3JnL2dyYXBocWwvJyArIHF1ZXJ5TmFtZSwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGhlYWRlcnMsXG4gICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBxdWVyeSwgdmFyaWFibGVzIH0pLFxuICB9KVxuICByZXR1cm4gcmVzLmpzb24oKVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIENvbW1lbnRMaXN0IHtcbiAgdG90YWw6IG51bWJlclxuICBsaXN0OiBSZXBseVtdXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZWxlY3RDb21tZW50cyh0YXJnZXQ6IHN0cmluZyk6IFByb21pc2U8Q29tbWVudExpc3Q+IHtcbiAgY29uc3QgeyBkYXRhIH0gPSBhd2FpdCByZXF1ZXN0KCdTRUxFQ1RfQ09NTUVOVFMnLCAncXVlcnkgU0VMRUNUX0NPTU1FTlRTKCRwYWdlUGFyYW06UGFnZVBhcmFtLCR0YXJnZXQ6U3RyaW5nLCRzZWFyY2hBZnRlcjpKU09OLCRsaWtlc0xlbmd0aDpJbnQsJGdyb3VwSWQ6SUQpe2NvbW1lbnRMaXN0KHBhZ2VQYXJhbTokcGFnZVBhcmFtLHRhcmdldDokdGFyZ2V0LHNlYXJjaEFmdGVyOiRzZWFyY2hBZnRlcixsaWtlc0xlbmd0aDokbGlrZXNMZW5ndGgsZ3JvdXBJZDokZ3JvdXBJZCl7dG90YWwsc2VhcmNoQWZ0ZXIsbGlrZXNMZW5ndGgsbGlzdHtpZCx1c2Vye2lkLG5pY2tuYW1lLHByb2ZpbGVJbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGF0dXN7Zm9sbG93aW5nLGZvbGxvd2VyfWRlc2NyaXB0aW9uLHJvbGUsbWFya3tpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX19Y29udGVudCxjcmVhdGVkLHJlbW92ZWQsYmxhbWVkLGJsYW1lZEJ5LGNvbW1lbnRzTGVuZ3RoLGxpa2VzTGVuZ3RoLGlzTGlrZSxoaWRlLHBpbm5lZCxpbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGlja2Vye2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fX19fScsIHtcbiAgICB0YXJnZXQsXG4gICAgcGFnZVBhcmFtOiB7XG4gICAgICBkaXNwbGF5OiAxMCxcbiAgICAgIG9yZGVyOiAxLFxuICAgICAgc29ydDogJ2NyZWF0ZWQnLFxuICAgIH0sXG4gIH0pXG4gIHJldHVybiBkYXRhLmNvbW1lbnRMaXN0XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjcmVhdGVDb21tZW50KHRhcmdldDogc3RyaW5nLCBjb250ZW50OiBzdHJpbmcsIHZhcmlhYmxlcz86IHtcbiAgaW1hZ2U/OiBzdHJpbmdcbiAgc3RpY2tlcj86IHN0cmluZ1xuICBzdGlja2VySXRlbT86IHN0cmluZ1xuICBncm91cElkPzogc3RyaW5nXG59KSB7XG4gIGNvbnN0IHsgZGF0YSB9ID0gYXdhaXQgcmVxdWVzdCgnQ1JFQVRFX0NPTU1FTlQnLCAnbXV0YXRpb24gQ1JFQVRFX0NPTU1FTlQoJGNvbnRlbnQ6U3RyaW5nLCRpbWFnZTpTdHJpbmcsJHN0aWNrZXI6SUQsJHN0aWNrZXJJdGVtOklELCR0YXJnZXQ6U3RyaW5nLCR0YXJnZXRTdWJqZWN0OlN0cmluZywkdGFyZ2V0VHlwZTpTdHJpbmcsJGdyb3VwSWQ6SUQpe2NyZWF0ZUNvbW1lbnQoY29udGVudDokY29udGVudCxpbWFnZTokaW1hZ2Usc3RpY2tlcjokc3RpY2tlcixzdGlja2VySXRlbTokc3RpY2tlckl0ZW0sdGFyZ2V0OiR0YXJnZXQsdGFyZ2V0U3ViamVjdDokdGFyZ2V0U3ViamVjdCx0YXJnZXRUeXBlOiR0YXJnZXRUeXBlLGdyb3VwSWQ6JGdyb3VwSWQpe3dhcm5pbmcsY29tbWVudHtpZCx1c2Vye2lkLG5pY2tuYW1lLHByb2ZpbGVJbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGF0dXN7Zm9sbG93aW5nLGZvbGxvd2VyfWRlc2NyaXB0aW9uLHJvbGUsbWFya3tpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX19Y29udGVudCxjcmVhdGVkLHJlbW92ZWQsYmxhbWVkLGJsYW1lZEJ5LGNvbW1lbnRzTGVuZ3RoLGxpa2VzTGVuZ3RoLGlzTGlrZSxoaWRlLHBpbm5lZCxpbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGlja2Vye2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fX19fScsIHtcbiAgICAuLi52YXJpYWJsZXMsXG4gICAgY29udGVudCxcbiAgICB0YXJnZXQsXG4gICAgdGFyZ2V0U3ViamVjdDogJ2NvbW1lbnQnLFxuICAgIHRhcmdldFR5cGU6ICdpbmRpdmlkdWFsJyxcbiAgfSlcbiAgcmV0dXJuIGRhdGEuY3JlYXRlQ29tbWVudFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlc291cmNlIHtcbiAgZmlsZW5hbWU6IHN0cmluZ1xuICBpbWFnZVR5cGU6IHN0cmluZ1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFVzZXIge1xuICBpZDogc3RyaW5nXG4gIG5pY2tuYW1lOiBzdHJpbmdcbiAgcHJvZmlsZUltYWdlOiBSZXNvdXJjZVxuICBzdGF0dXM6IHtcbiAgICBmb2xsb3dpbmc6IG51bWJlclxuICAgIGZvbGxvd2VyOiBudW1iZXJcbiAgfVxuICBkZXNjcmlwdGlvbjogc3RyaW5nXG4gIHJvbGU6ICdtZW1iZXInIHwgJ2FkbWluJyB8ICdndWFyZCcgfCAnc3R1ZGVudCdcbiAgbWFyazogUmVzb3VyY2UgfCBudWxsXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVwbHkge1xuICBpZDogc3RyaW5nXG4gIHVzZXI6IFVzZXJcbiAgY29udGVudDogc3RyaW5nXG4gIGNyZWF0ZWQ6IHN0cmluZ1xuICByZW1vdmVkOiBudWxsXG4gIGJsYW1lZDogYm9vbGVhblxuICBibGFtZWRCeTogJ2NsZWFuYm90JyB8IG51bGxcbiAgY29tbWVudHNMZW5ndGg6IG51bWJlclxuICBsaWtlc0xlbmd0aDogbnVtYmVyXG4gIGlzTGlrZTogc3RyaW5nIHwgbnVsbFxuICBoaWRlOiBib29sZWFuXG4gIHBpbm5lZDogYm9vbGVhblxuICBpbWFnZTogUmVzb3VyY2UgfCBudWxsXG4gIHN0aWNrZXI6IFJlc291cmNlIHwgbnVsbFxufVxuIiwiLy8gZXh0cmFjdGVkIGJ5IG1pbmktY3NzLWV4dHJhY3QtcGx1Z2luXG5leHBvcnQge307IiwiLy8gVGhlIG1vZHVsZSBjYWNoZVxudmFyIF9fd2VicGFja19tb2R1bGVfY2FjaGVfXyA9IHt9O1xuXG4vLyBUaGUgcmVxdWlyZSBmdW5jdGlvblxuZnVuY3Rpb24gX193ZWJwYWNrX3JlcXVpcmVfXyhtb2R1bGVJZCkge1xuXHQvLyBDaGVjayBpZiBtb2R1bGUgaXMgaW4gY2FjaGVcblx0dmFyIGNhY2hlZE1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF07XG5cdGlmIChjYWNoZWRNb2R1bGUgIT09IHVuZGVmaW5lZCkge1xuXHRcdHJldHVybiBjYWNoZWRNb2R1bGUuZXhwb3J0cztcblx0fVxuXHQvLyBDcmVhdGUgYSBuZXcgbW9kdWxlIChhbmQgcHV0IGl0IGludG8gdGhlIGNhY2hlKVxuXHR2YXIgbW9kdWxlID0gX193ZWJwYWNrX21vZHVsZV9jYWNoZV9fW21vZHVsZUlkXSA9IHtcblx0XHQvLyBubyBtb2R1bGUuaWQgbmVlZGVkXG5cdFx0Ly8gbm8gbW9kdWxlLmxvYWRlZCBuZWVkZWRcblx0XHRleHBvcnRzOiB7fVxuXHR9O1xuXG5cdC8vIEV4ZWN1dGUgdGhlIG1vZHVsZSBmdW5jdGlvblxuXHRfX3dlYnBhY2tfbW9kdWxlc19fW21vZHVsZUlkXShtb2R1bGUsIG1vZHVsZS5leHBvcnRzLCBfX3dlYnBhY2tfcmVxdWlyZV9fKTtcblxuXHQvLyBSZXR1cm4gdGhlIGV4cG9ydHMgb2YgdGhlIG1vZHVsZVxuXHRyZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG59XG5cbiIsIi8vIGRlZmluZSBnZXR0ZXIgZnVuY3Rpb25zIGZvciBoYXJtb255IGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uZCA9IChleHBvcnRzLCBkZWZpbml0aW9uKSA9PiB7XG5cdGZvcih2YXIga2V5IGluIGRlZmluaXRpb24pIHtcblx0XHRpZihfX3dlYnBhY2tfcmVxdWlyZV9fLm8oZGVmaW5pdGlvbiwga2V5KSAmJiAhX193ZWJwYWNrX3JlcXVpcmVfXy5vKGV4cG9ydHMsIGtleSkpIHtcblx0XHRcdE9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBrZXksIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBkZWZpbml0aW9uW2tleV0gfSk7XG5cdFx0fVxuXHR9XG59OyIsIl9fd2VicGFja19yZXF1aXJlX18ubyA9IChvYmosIHByb3ApID0+IChPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wKSkiLCIvLyBkZWZpbmUgX19lc01vZHVsZSBvbiBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLnIgPSAoZXhwb3J0cykgPT4ge1xuXHRpZih0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2wudG9TdHJpbmdUYWcpIHtcblx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgU3ltYm9sLnRvU3RyaW5nVGFnLCB7IHZhbHVlOiAnTW9kdWxlJyB9KTtcblx0fVxuXHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgJ19fZXNNb2R1bGUnLCB7IHZhbHVlOiB0cnVlIH0pO1xufTsiLCJpbXBvcnQgeyBjcmVhdGVSZXBseSwgdHlwZSBDbGFzc05hbWVzIH0gZnJvbSAnLi9yZXBseSdcbmltcG9ydCB7IHNlbGVjdENvbW1lbnRzLCBjcmVhdGVDb21tZW50LCB0eXBlIENvbW1lbnRMaXN0LCB0eXBlIFJlcGx5IH0gZnJvbSAnLi9yZXF1ZXN0J1xuaW1wb3J0ICcuL3N0eWxlJ1xuXG4vLyDsnbTrr7gg67Cp66y47ZWcIGxp66W8IOyggOyepe2VqeuLiOuLpC5cbmNvbnN0IHZpc2l0ZWQgPSBuZXcgV2Vha1NldDxFbGVtZW50PigpXG5cbi8vIO2KueyglSDrjJPquIDsnZgg64yA64yT6riA7J2EIOq4sOuhne2VtOuRoeuLiOuLpC5cbmNvbnN0IGNvbW1lbnRSZXBseU1hcCA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPENvbW1lbnRMaXN0Pj4oKVxuXG4vLyBET03snLzroZwg7KeB7KCRIOyDneyEse2VnCB1bOydmCDrjIDrjJPquIDsnYQg7KCA7J6l7ZWp64uI64ukLiDsnbTripQg64yA64yT6riA7J2YIOuMk+q4gOydhCDsobDtmoztlZjquLAg7JyE7ZW0IO2VhOyalO2VqeuLiOuLpC5cbmNvbnN0IGNvbW1lbnRMaXN0TWFwID0gbmV3IE1hcDxFbGVtZW50LCBQcm9taXNlPFtzdHJpbmcsIFJlcGx5XVtdPj4oKVxuXG5pbnRlcmZhY2UgRmliZXJDaGlsZCB7XG4gIHBlbmRpbmdQcm9wczogdW5rbm93bltdXG4gIHNpYmxpbmc6IHVua25vd25cbn1cblxuZnVuY3Rpb24gaGlqYWNrQ29tbWVudHModWw6IG9iamVjdCkge1xuICAvLyBfX3JlYWN0RmliZXIk66GcIOyLnOyeke2VmOuKlCDtgqTrpbwg7LC+7Iq164uI64ukLlxuICBjb25zdCByZWFjdEZpYmVyS2V5ID0gT2JqZWN0LmtleXModWwpLmZpbmQodiA9PiB2LnN0YXJ0c1dpdGgoJ19fcmVhY3RGJykpXG4gIGlmICghcmVhY3RGaWJlcktleSkgcmV0dXJuXG5cbiAgLy8gX19yZWFjdEZpYmVyJOydmCDqsJLsnYQg6rKA7Kad7ZWp64uI64ukLlxuICBjb25zdCByZWFjdEZpYmVyID0gKHVsIGFzIFJlY29yZDx0eXBlb2YgcmVhY3RGaWJlcktleSwgdW5rbm93bj4pW3JlYWN0RmliZXJLZXldXG4gIGlmICghKFxuICAgIHJlYWN0RmliZXIgJiYgdHlwZW9mIHJlYWN0RmliZXIgPT0gJ29iamVjdCcgJiYgJ2NoaWxkJyBpbiByZWFjdEZpYmVyICYmXG4gICAgcmVhY3RGaWJlci5jaGlsZCAmJiB0eXBlb2YgcmVhY3RGaWJlci5jaGlsZCA9PSAnb2JqZWN0JyAmJiAncGVuZGluZ1Byb3BzJyBpbiByZWFjdEZpYmVyLmNoaWxkICYmICdzaWJsaW5nJyBpbiByZWFjdEZpYmVyLmNoaWxkICYmXG4gICAgQXJyYXkuaXNBcnJheShyZWFjdEZpYmVyLmNoaWxkLnBlbmRpbmdQcm9wcylcbiAgKSkgcmV0dXJuXG5cbiAgLy8gX19yZWFjdEZpYmVyJOulvCDthrXtlbQg64yT6riA7J2YIGlk66W8IOyVjOyVhOuDheuLiOuLpC5cbiAgZnVuY3Rpb24gZ2V0Q29tbWVudFJlY3Vyc2l2ZShjaGlsZDogRmliZXJDaGlsZCk6IChyZWFkb25seSBbc3RyaW5nLCBSZXBseV0pW10ge1xuICAgIGNvbnN0IGNvbW1lbnRJZExpc3QgPSBjaGlsZC5wZW5kaW5nUHJvcHMuZmlsdGVyKCh2OiB1bmtub3duKTogdiBpcyB7IHByb3BzOiBSZXBseSB9ID0+ICEhKFxuICAgICAgdiAmJiB0eXBlb2YgdiA9PSAnb2JqZWN0JyAmJiAncHJvcHMnIGluIHYgJiZcbiAgICAgIHYucHJvcHMgJiYgdHlwZW9mIHYucHJvcHMgPT0gJ29iamVjdCcgJiYgJ2lkJyBpbiB2LnByb3BzICYmXG4gICAgICB0eXBlb2Ygdi5wcm9wcy5pZCA9PSAnc3RyaW5nJ1xuICAgICkpLm1hcCh2ID0+IFt2LnByb3BzLmlkLCB2LnByb3BzXSBhcyBjb25zdClcblxuICAgIGlmIChcbiAgICAgIGNoaWxkLnNpYmxpbmcgJiYgdHlwZW9mIGNoaWxkLnNpYmxpbmcgPT0gJ29iamVjdCcgJiYgJ2NoaWxkJyBpbiBjaGlsZC5zaWJsaW5nICYmXG4gICAgICAncGVuZGluZ1Byb3BzJyBpbiBjaGlsZC5zaWJsaW5nICYmICdzaWJsaW5nJyBpbiBjaGlsZC5zaWJsaW5nICYmIEFycmF5LmlzQXJyYXkoY2hpbGQuc2libGluZy5wZW5kaW5nUHJvcHMpXG4gICAgKSByZXR1cm4gY29tbWVudElkTGlzdC5jb25jYXQoZ2V0Q29tbWVudFJlY3Vyc2l2ZSh7XG4gICAgICBwZW5kaW5nUHJvcHM6IGNoaWxkLnNpYmxpbmcucGVuZGluZ1Byb3BzLFxuICAgICAgc2libGluZzogY2hpbGQuc2libGluZy5zaWJsaW5nLFxuICAgIH0pKVxuICAgIGVsc2UgcmV0dXJuIGNvbW1lbnRJZExpc3RcbiAgfVxuXG4gIGNvbnN0IGNvbW1lbnRJZExpc3QgPSBnZXRDb21tZW50UmVjdXJzaXZlKHtcbiAgICBwZW5kaW5nUHJvcHM6IHJlYWN0RmliZXIuY2hpbGQucGVuZGluZ1Byb3BzLFxuICAgIHNpYmxpbmc6IHJlYWN0RmliZXIuY2hpbGQuc2libGluZyxcbiAgfSlcblxuICAvLyDrjJPquIDsnZggaWQg66as7Iqk7Yq466W8IFtpZCwg64yA64yT6riAIFByb21pc2VdIO2Yle2DnOydmCDsl5TtirjrpqzroZwg67CU6r646rOgIGNvbW1lbnRSZXBseU1hcOyXkCDstpTqsIDtlanri4jri6QuXG4gIGNvbnN0IHJlcGx5RW50cmllcyA9IGNvbW1lbnRJZExpc3QubWFwKChbaWRdKSA9PiBbaWQsIGNvbW1lbnRSZXBseU1hcC5nZXQoaWQpIHx8IHNlbGVjdENvbW1lbnRzKGlkKV0gYXMgY29uc3QpXG4gIGZvciAoY29uc3QgW2lkLCBwcm9taXNlXSBvZiByZXBseUVudHJpZXMpIGNvbW1lbnRSZXBseU1hcC5zZXQoaWQsIHByb21pc2UpXG5cbiAgcmV0dXJuIGNvbW1lbnRJZExpc3Rcbn1cblxuLy8gc2V0SW50ZXJ2YWzsnYQg7Ya17ZW0IOuMk+q4gCDrpqzsiqTtirjrpbwg6rCQ7Iuc7ZWp64uI64ukLiBNdXRhdGlvbk9ic2VydmVy66GcIOqwkOyngCDsi5wsIF9fcmVhY3RGaWJlciQg67OA6rK9IOyngOyXsOydhCDqsJDsp4DtlZjsp4Ag66q77ZWp64uI64ukLlxuc2V0SW50ZXJ2YWwoKCkgPT4gZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbCgnLmVmbXRmdWIxLC5ldWhteGxyMScpLmZvckVhY2goYXN5bmMgdWwgPT4ge1xuICBjb25zdCBjb21tZW50cyA9IGF3YWl0IGNvbW1lbnRMaXN0TWFwLmdldCh1bCkgfHwgaGlqYWNrQ29tbWVudHModWwpXG4gIGlmICghY29tbWVudHMpIHJldHVyblxuICBjb21tZW50cy5mb3JFYWNoKCh2YWx1ZSwgaW5kZXgpID0+IHF1ZXJ5UmVwbHlMaXN0KHVsLCB2YWx1ZSwgaW5kZXgpKVxufSkpXG5cbmZ1bmN0aW9uIHF1ZXJ5UmVwbHlMaXN0KHVsOiBFbGVtZW50LCBbY29tbWVudElkLCByZXBseV06IHJlYWRvbmx5IFtzdHJpbmcsIFJlcGx5XSwgaW5kZXg6IG51bWJlcik6IHZvaWRcbmZ1bmN0aW9uIHF1ZXJ5UmVwbHlMaXN0KHVsOiBFbGVtZW50LCBbY29tbWVudElkLCByZXBseV06IHJlYWRvbmx5IFtzdHJpbmcsIFJlcGx5XSwgaW5kZXg6IG51bWJlciwgZm9yY2VVcGRhdGU6IHRydWUpOiBQcm9taXNlPENoaWxkTm9kZSB8IHVuZGVmaW5lZD5cbmZ1bmN0aW9uIHF1ZXJ5UmVwbHlMaXN0KHVsOiBFbGVtZW50LCBbY29tbWVudElkLCByZXBseV06IHJlYWRvbmx5IFtzdHJpbmcsIFJlcGx5XSwgaW5kZXg6IG51bWJlciwgZm9yY2VVcGRhdGUgPSBmYWxzZSkge1xuICAvLyB1bOydmCBpbmRleOyXkCDtlbTri7ntlZjripQgbGnrpbwg7LC+7Iq164uI64ukLlxuICBjb25zdCBsaSA9IHVsLmNoaWxkcmVuW2luZGV4XVxuICBpZiAoIWxpIHx8IHZpc2l0ZWQuaGFzKGxpKSkgcmV0dXJuXG5cbiAgLy8g7KKL7JWE7JqULCDrjJPquIAg67KE7Yq8IOuqqeuhneydhCDssL7sirXri4jri6QuXG4gIGNvbnN0IGJ1dHRvbnMgPSBsaS5xdWVyeVNlbGVjdG9yKCcuZTE1a2U5YzUwJylcbiAgY29uc3QgbGlrZUJ1dHRvbiA9IGJ1dHRvbnM/LmZpcnN0RWxlbWVudENoaWxkXG4gIGlmICghbGlrZUJ1dHRvbikgcmV0dXJuXG5cbiAgLy8g7KKL7JWE7JqUIOuyhO2KvOydhCDrs7XsoJztlbTshJwg64yT6riAIOuyhO2KvOydhCDrp4zrk63ri4jri6QuXG4gIGNvbnN0IHJlcGx5QnV0dG9uID0gbGlrZUJ1dHRvbj8uY2xvbmVOb2RlKHRydWUpXG4gIGlmICghKHJlcGx5QnV0dG9uIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQpKSByZXR1cm5cblxuICB2aXNpdGVkLmFkZChsaSlcblxuICAvLyDrp4zslb0g7J2066+4IOuMk+q4gCDrsoTtirzsnbQg7J6I64uk66m0IOyCreygnO2VqeuLiOuLpC5cbiAgaWYgKGJ1dHRvbnM/LmNoaWxkRWxlbWVudENvdW50ID4gMSkgYnV0dG9ucy5sYXN0Q2hpbGQ/LnJlbW92ZSgpXG5cbiAgLy8gcmVwbHlCdXR0b24g64K067aA7J2YIDxhIHJvbGU9J2J1dHRvbicgY2xhc3M9J2xpa2UnPiDsmpTshozsnZgg7YG0656Y7Iqk7JmAIOuCtOyaqeydhCDrs4Dqsr3tlanri4jri6QuXG4gIHJlcGx5QnV0dG9uLmZpcnN0RWxlbWVudENoaWxkLmNsYXNzTmFtZSA9ICdyZXBseSdcbiAgcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQudGV4dENvbnRlbnQgPSAn64u16riAIDAnIC8vIOuLteq4gCDsiKvsnpDripQg7JWE656Y7J2YIFByb21pc2Xsl5Ag7J2Y7ZW0IOuzgOqyveuQoCDsmIjsoJXsnoXri4jri6QuXG4gIGJ1dHRvbnMuYXBwZW5kQ2hpbGQocmVwbHlCdXR0b24pXG5cbiAgbGV0IHJlbmRlcmVkID0gZmFsc2VcbiAgY29uc3QgcmVwbHlMaXN0ID0gY29tbWVudFJlcGx5TWFwLmdldChjb21tZW50SWQpXG4gIGlmIChmb3JjZVVwZGF0ZSAmJiByZXBseUxpc3QpIHtcbiAgICBjb21tZW50UmVwbHlNYXAuZGVsZXRlKGNvbW1lbnRJZClcbiAgICByZXBseUxpc3QudGhlbihyZXBseUxpc3QgPT4ge1xuICAgICAgaWYgKCFyZXBseUJ1dHRvbi5maXJzdEVsZW1lbnRDaGlsZCB8fCByZW5kZXJlZCkgcmV0dXJuXG4gICAgICByZXBseUJ1dHRvbi5maXJzdEVsZW1lbnRDaGlsZC50ZXh0Q29udGVudCA9IGDri7XquIAgJHtyZXBseUxpc3QudG90YWx9YFxuICAgIH0pXG4gIH1cblxuICBjb25zdCByZXBseVByb21pc2UgPSBjb21tZW50UmVwbHlNYXAuZ2V0KGNvbW1lbnRJZCkgfHwgc2VsZWN0Q29tbWVudHMoY29tbWVudElkKVxuICBjb21tZW50UmVwbHlNYXAuc2V0KGNvbW1lbnRJZCwgcmVwbHlQcm9taXNlKVxuICByZXBseVByb21pc2UudGhlbihhc3luYyByZXBseSA9PiB7XG4gICAgaWYgKCFyZXBseUJ1dHRvbi5maXJzdEVsZW1lbnRDaGlsZCkgcmV0dXJuXG4gICAgcmVuZGVyZWQgPSB0cnVlXG4gICAgcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQudGV4dENvbnRlbnQgPSBg64u16riAICR7cmVwbHkudG90YWx9YFxuICB9KVxuXG4gIGxldCBjb21tZW50TGlzdDogQ2hpbGROb2RlIHwgbnVsbCA9IG51bGxcblxuICBmdW5jdGlvbiBjbG9zZUNvbW1lbnRMaXN0KGV2ZW50OiBFdmVudCkge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICBjb21tZW50TGlzdD8ucmVtb3ZlKClcbiAgICBjb21tZW50TGlzdCA9IG51bGxcbiAgfVxuXG4gIC8vIGZ1bmN0aW9uIOyCrOyaqSDsi5wg7Zi47J207Iqk7YyF7Jy866GcIOyduO2VtCBsaeqwgCB1bmRlZmluZWTroZwg7J247Iud65CgIOyImCDsnojsirXri4jri6QuIOq3uOufrOuvgOuhnCBjb25zdOyZgCDtmZTsgrTtkZwg7ZWo7IiY66W8IOyCrOyaqe2WiOyKteuLiOuLpC5cbiAgY29uc3Qgb3BlbkNvbW1lbnRMaXN0ID0gYXN5bmMgKCkgPT4ge1xuICAgIGlmICghdWwucGFyZW50RWxlbWVudD8ucGFyZW50RWxlbWVudCkgcmV0dXJuXG4gICAgY29tbWVudExpc3QgPSBjcmVhdGVSZXBseUxpc3QodWwucGFyZW50RWxlbWVudC5wYXJlbnRFbGVtZW50LCBbY29tbWVudElkLCByZXBseVByb21pc2VdLCBjbG9zZUNvbW1lbnRMaXN0LCBhc3luYyAoKSA9PiB7XG4gICAgICB2aXNpdGVkLmRlbGV0ZShsaSlcblxuICAgICAgY29uc3QgbGlzdCA9IHF1ZXJ5UmVwbHlMaXN0KHVsLCBbY29tbWVudElkLCByZXBseV0sIGluZGV4LCB0cnVlKVxuICAgICAgY29uc3QgcHJldkNvbW1lbnRMaXN0ID0gY29tbWVudExpc3RcbiAgICAgIGNvbW1lbnRMaXN0ID0gYXdhaXQgbGlzdCB8fCBudWxsXG4gICAgICBwcmV2Q29tbWVudExpc3Q/LnJlbW92ZSgpXG4gICAgfSlcbiAgICBpZiAoZm9yY2VVcGRhdGUpIGF3YWl0IHJlcGx5UHJvbWlzZVxuICAgIGlmIChjb21tZW50TGlzdCkgcmV0dXJuIGxpLmFwcGVuZENoaWxkKGNvbW1lbnRMaXN0KVxuICB9XG5cbiAgcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBldmVudCA9PiB7XG4gICAgaWYgKGNvbW1lbnRMaXN0KSBjbG9zZUNvbW1lbnRMaXN0KGV2ZW50KVxuICAgIGVsc2Ugb3BlbkNvbW1lbnRMaXN0KClcbiAgfSlcblxuICBpZiAoZm9yY2VVcGRhdGUpIHJldHVybiBvcGVuQ29tbWVudExpc3QoKVxufVxuXG5mdW5jdGlvbiBjcmVhdGVSZXBseUxpc3QoY29tbWVudENvbnRhaW5lcjogSFRNTEVsZW1lbnQsIFtjb21tZW50SWQsIHJlcGx5TGlzdFByb21pc2VdOiBbc3RyaW5nLCBQcm9taXNlPENvbW1lbnRMaXN0Pl0sIGNsb3NlQ29tbWVudExpc3Q6IChldmVudDogRXZlbnQpID0+IHZvaWQsIHJlcmVuZGVyOiAoKSA9PiB2b2lkKSB7XG4gIGNvbnN0IHJlcGx5Q29udGFpbmVyID0gY29tbWVudENvbnRhaW5lci5jbG9uZU5vZGUodHJ1ZSkubGFzdENoaWxkXG4gIGlmICghKHJlcGx5Q29udGFpbmVyIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQgJiYgY29tbWVudENvbnRhaW5lci5sYXN0Q2hpbGQgaW5zdGFuY2VvZiBIVE1MRWxlbWVudCkpIHJldHVybiByZXBseUNvbnRhaW5lclxuXG4gIGNvbnN0IHRleHRhcmVhID0gcmVwbHlDb250YWluZXIucXVlcnlTZWxlY3RvcignI1dyaXRlJylcbiAgaWYgKHRleHRhcmVhIGluc3RhbmNlb2YgSFRNTFRleHRBcmVhRWxlbWVudCkgdGV4dGFyZWEudmFsdWUgPSAnJ1xuXG4gIGNvbnN0IHVsID0gcmVwbHlDb250YWluZXIuZmlyc3RFbGVtZW50Q2hpbGRcbiAgaWYgKCF1bCkgcmV0dXJuIHJlcGx5Q29udGFpbmVyXG4gIHVsLmlubmVySFRNTCA9ICcnXG5cbiAgY29uc3QgY2xhc3NOYW1lczogQ2xhc3NOYW1lcyA9IHtcbiAgICBsaTogY29tbWVudENvbnRhaW5lci5sYXN0Q2hpbGQucXVlcnlTZWxlY3RvcignbGknKSEuY2xhc3NOYW1lLFxuICAgIGRpdjogY29tbWVudENvbnRhaW5lci5sYXN0Q2hpbGQucXVlcnlTZWxlY3RvcignbGk+ZGl2JykhLmNsYXNzTmFtZSxcbiAgICBwcm9maWxlOiBjb21tZW50Q29udGFpbmVyLmxhc3RDaGlsZC5xdWVyeVNlbGVjdG9yKCdsaT5kaXY+YScpIS5jbGFzc05hbWUsXG4gICAgaW5mbzogY29tbWVudENvbnRhaW5lci5sYXN0Q2hpbGQucXVlcnlTZWxlY3RvcignbGk+ZGl2PmRpdicpIS5jbGFzc05hbWUsXG4gIH1cblxuICByZXBseUxpc3RQcm9taXNlLnRoZW4ocmVwbHlMaXN0ID0+IHVsLmFwcGVuZCguLi5yZXBseUxpc3QubGlzdC5tYXAocmVwbHkgPT4gY3JlYXRlUmVwbHkocmVwbHksIGNsYXNzTmFtZXMpKSkpXG4gIGNvbW1lbnRMaXN0TWFwLnNldCh1bCwgcmVwbHlMaXN0UHJvbWlzZS50aGVuKHJlcGx5TGlzdCA9PiByZXBseUxpc3QubGlzdC5tYXAodiA9PiBbdi5pZCwgdl0pKSlcblxuICAvLyBTYXZlSW5wdXQg7Zi47ZmY7J2EIOychO2VtCBldmVudCDtgbTrnpjsiqTrpbwg7IKt7KCc7ZWp64uI64ukLlxuICByZXBseUNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKCcuZXZlbnQnKT8uY2xhc3NMaXN0LnJlbW92ZSgnZXZlbnQnKVxuXG4gIHJlcGx5Q29udGFpbmVyLnF1ZXJ5U2VsZWN0b3IoJy5yZXBseV9mb2xkLC5ldWhteGxyMCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIGNsb3NlQ29tbWVudExpc3QpXG4gIHJlcGx5Q29udGFpbmVyLnF1ZXJ5U2VsZWN0b3IoJy5lMTM4MjFsZDInKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBhc3luYyBldmVudCA9PiB7XG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKVxuICAgIGNvbnN0IGlucHV0ID0gcmVwbHlDb250YWluZXIucXVlcnlTZWxlY3RvcignI1dyaXRlJylcbiAgICBpZiAoIShpbnB1dCBpbnN0YW5jZW9mIEhUTUxUZXh0QXJlYUVsZW1lbnQpKSByZXR1cm5cbiAgICBhd2FpdCBjcmVhdGVDb21tZW50KGNvbW1lbnRJZCwgaW5wdXQudmFsdWUpXG4gICAgcmVyZW5kZXIoKVxuICB9KVxuXG4gIHJldHVybiByZXBseUNvbnRhaW5lclxufVxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9