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
    profile.style.backgroundImage = reply.user.profileImage
        ? `url("/uploads/${reply.user.profileImage.filename.substring(0, 2)}/${reply.user.profileImage.filename.substring(2, 4)}/${reply.user.profileImage.filename}.${reply.user.profileImage.imageType}"),url("/img/EmptyImage.svg")`
        : 'url("/img/DefaultCardUserThmb.svg"),url("/img/EmptyImage.svg")';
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
async function request(operatorName, query, variables) {
    const { props: { initialProps: { csrfToken }, pageProps: { initialState: { common: { user } } } } } = __NEXT_DATA__;
    const headers = new Headers({
        'Content-Type': 'application/json',
        'Csrf-Token': csrfToken,
    });
    if (user)
        headers.set('X-Token', user.xToken);
    const res = await fetch('https://playentry.org/graphql/' + operatorName, {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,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YWNrOi8vY29tbWVudC1pbi1jb21tZW50Ly4vc3JjL3JlcXVlc3QudHMiLCJ3ZWJwYWNrOi8vY29tbWVudC1pbi1jb21tZW50Ly4vc3JjL3N0eWxlLmNzcz9hZmY3Iiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL2Jvb3RzdHJhcCIsIndlYnBhY2s6Ly9jb21tZW50LWluLWNvbW1lbnQvd2VicGFjay9ydW50aW1lL2RlZmluZSBwcm9wZXJ0eSBnZXR0ZXJzIiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL3J1bnRpbWUvaGFzT3duUHJvcGVydHkgc2hvcnRoYW5kIiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2NvbW1lbnQtaW4tY29tbWVudC8uL3NyYy9pbmRleC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgdHlwZSB7IFJlcGx5IH0gZnJvbSAnLi9yZXF1ZXN0J1xuXG5leHBvcnQgaW50ZXJmYWNlIENsYXNzTmFtZXMge1xuICBsaTogc3RyaW5nXG4gIGRpdjogc3RyaW5nXG4gIHByb2ZpbGU6IHN0cmluZ1xuICBpbmZvOiBzdHJpbmdcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVJlcGx5KHJlcGx5OiBSZXBseSwgYzogQ2xhc3NOYW1lcykge1xuICBjb25zdCBsaSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2xpJylcbiAgbGkuY2xhc3NOYW1lID0gYy5saVxuICBsaS5zdHlsZS5tYXJnaW4gPSAnMCAyN3B4J1xuXG4gIGNvbnN0IGRpdiA9IGxpLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpKVxuICBkaXYuY2xhc3NOYW1lID0gYy5kaXZcblxuICBjb25zdCBwcm9maWxlID0gZGl2LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKSlcbiAgcHJvZmlsZS5jbGFzc05hbWUgPSBjLnByb2ZpbGVcblxuICBjb25zdCBwcm9maWxlU3BhbiA9IHByb2ZpbGUuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpKVxuICBwcm9maWxlU3Bhbi5jbGFzc05hbWUgPSAnYmxpbmQnXG4gIHByb2ZpbGVTcGFuLnRleHRDb250ZW50ID0gJ+ycoOyggCDsjbjrhKTsnbwnXG5cbiAgY29uc3QgaW5mbyA9IGRpdi5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKSlcbiAgaW5mby5jbGFzc05hbWUgPSBjLmluZm9cblxuICBjb25zdCBuaWNrbmFtZSA9IGluZm8uYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYScpKVxuICBjb25zdCBkYXRlID0gaW5mby5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdlbScpKVxuXG4gIGNvbnN0IGNvbnRlbnQgPSBkaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JykpXG4gIGNvbnRlbnQuY2xhc3NOYW1lID0gJ2Nzcy02d3E2MGggZTFpNDFia3UxJ1xuXG4gIGNvbnN0IGJ1dHRvbnMgPSBkaXYuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2JykpXG4gIGJ1dHRvbnMuY2xhc3NOYW1lID0gJ2Nzcy0xZGN3YWhtIGUxNWtlOWM1MCdcblxuICBjb25zdCBsaWtlQnV0dG9uID0gYnV0dG9ucy5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdlbScpKS5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdhJykpXG4gIGxpa2VCdXR0b24ucm9sZSA9ICdidXR0b24nXG4gIGxpa2VCdXR0b24uY2xhc3NOYW1lID0gJ2xpa2UnXG4gIGxpa2VCdXR0b24uYXBwZW5kKCfsoovslYTsmpQnLCAnICcpXG5cbiAgY29uc3QgbWVudUJ1dHRvbkNvbnRhaW5lciA9IGRpdi5hcHBlbmRDaGlsZChkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKSlcbiAgbWVudUJ1dHRvbkNvbnRhaW5lci5jbGFzc05hbWUgPSAnY3NzLTEzcThjNjYgZTEyYWxybG8yJ1xuXG4gIGNvbnN0IG1lbnVCdXR0b24gPSBtZW51QnV0dG9uQ29udGFpbmVyLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2EnKSlcbiAgbWVudUJ1dHRvbi5ocmVmID0gJy8nXG4gIG1lbnVCdXR0b24ucm9sZSA9ICdidXR0b24nXG4gIG1lbnVCdXR0b24uY2xhc3NOYW1lID0gJ2Nzcy05a3RzYnIgZTEyYWxybG8xJ1xuICBtZW51QnV0dG9uLnN0eWxlLmRpc3BsYXkgPSAnYmxvY2snXG5cbiAgY29uc3QgbWVudVNwYW4gPSBtZW51QnV0dG9uLmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKSlcbiAgbWVudVNwYW4uY2xhc3NOYW1lID0gJ2JsaW5kJ1xuICBtZW51U3Bhbi50ZXh0Q29udGVudCA9ICfrjZTrs7TquLAnXG5cbiAgcHJvZmlsZS5ocmVmID0gbmlja25hbWUuaHJlZiA9IGAvcHJvZmlsZS8ke3JlcGx5LnVzZXIuaWR9YFxuICBuaWNrbmFtZS50ZXh0Q29udGVudCA9IHJlcGx5LnVzZXIubmlja25hbWVcbiAgcHJvZmlsZS5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSByZXBseS51c2VyLnByb2ZpbGVJbWFnZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA/IGB1cmwoXCIvdXBsb2Fkcy8ke3JlcGx5LnVzZXIucHJvZmlsZUltYWdlLmZpbGVuYW1lLnN1YnN0cmluZygwLCAyKX0vJHtyZXBseS51c2VyLnByb2ZpbGVJbWFnZS5maWxlbmFtZS5zdWJzdHJpbmcoMiwgNCl9LyR7cmVwbHkudXNlci5wcm9maWxlSW1hZ2UuZmlsZW5hbWV9LiR7cmVwbHkudXNlci5wcm9maWxlSW1hZ2UuaW1hZ2VUeXBlfVwiKSx1cmwoXCIvaW1nL0VtcHR5SW1hZ2Uuc3ZnXCIpYFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA6ICd1cmwoXCIvaW1nL0RlZmF1bHRDYXJkVXNlclRobWIuc3ZnXCIpLHVybChcIi9pbWcvRW1wdHlJbWFnZS5zdmdcIiknXG5cbiAgY29uc3QgY3JlYXRlZCA9IG5ldyBEYXRlKHJlcGx5LmNyZWF0ZWQpXG4gIGRhdGUudGV4dENvbnRlbnQgPSBgJHtjcmVhdGVkLmdldEZ1bGxZZWFyKCkgJSAxMDB9LiR7KGNyZWF0ZWQuZ2V0TW9udGgoKSArIDEgKyAnJykucGFkU3RhcnQoMiwgJzAnKX0uJHsoY3JlYXRlZC5nZXREYXRlKCkgKyAnJykucGFkU3RhcnQoMiwgJzAnKX0g44O7ICR7KGNyZWF0ZWQuZ2V0SG91cnMoKSArICcnKS5wYWRTdGFydCgyLCAnMCcpfTokeyhjcmVhdGVkLmdldE1pbnV0ZXMoKSArICcnKS5wYWRTdGFydCgyLCAnMCcpfWBcblxuICBpZiAocmVwbHkuYmxhbWVkIHx8IHJlcGx5LmhpZGUpIHtcbiAgICBjb25zdCBlbSA9IGNvbnRlbnQuYXBwZW5kQ2hpbGQoZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZW0nKSlcbiAgICBlbS5jbGFzc05hbWUgPSAnY3NzLTFqdTA4eGEgZTFpNDFia3UwJ1xuXG4gICAgaWYgKHJlcGx5LmhpZGUpIHtcbiAgICAgIGVtLnRleHRDb250ZW50ID0gJ+qyjOyLnOusvCDsnpHshLHsnpDsl5Ag7J2Y7ZW0IOqwgOugpOynhCDrjJPquIDsnoXri4jri6QuJ1xuICAgIH0gZWxzZSBpZiAocmVwbHkuYmxhbWVkKSB7XG4gICAgICBpZiAocmVwbHkuYmxhbWVkQnkgPT0gJ2NsZWFuYm90JykgZW0udGV4dENvbnRlbnQgPSAn7YG066aw67SH7J20IOu2gOyggeygiO2VnCDtkZztmITsnYQg6rCQ7KeA7ZaI7Iq164uI64ukLidcbiAgICAgIGVsc2UgZW0udGV4dENvbnRlbnQgPSAn67aA7KCB7KCI7ZWcIO2RnO2YhOycvOuhnCDsnbjtlbQg6rCA66Ck7KeEIOuMk+q4gOyeheuLiOuLpC4nXG4gICAgfVxuXG4gICAgYnV0dG9ucy5yZW1vdmUoKVxuICB9IGVsc2Uge1xuICAgIGNvbnRlbnQudGV4dENvbnRlbnQgPSByZXBseS5jb250ZW50XG4gIH1cblxuICBsaWtlQnV0dG9uLmFwcGVuZChyZXBseS5saWtlc0xlbmd0aCArICcnKVxuXG4gIHJldHVybiBsaVxufVxuIiwiZGVjbGFyZSBnbG9iYWwge1xuICB2YXIgX19ORVhUX0RBVEFfXzoge1xuICAgIHByb3BzOiB7XG4gICAgICBpbml0aWFsUHJvcHM6IHtcbiAgICAgICAgY3NyZlRva2VuOiBzdHJpbmdcbiAgICAgIH1cbiAgICAgIHBhZ2VQcm9wczoge1xuICAgICAgICBpbml0aWFsU3RhdGU6IHtcbiAgICAgICAgICBjb21tb246IHtcbiAgICAgICAgICAgIHVzZXI6IHtcbiAgICAgICAgICAgICAgeFRva2VuOiBzdHJpbmdcbiAgICAgICAgICAgIH0gfCBudWxsXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG59XG5cbi8qKlxuICog7JuQ7ZWY64qUIGdyYXBocWwg7JqU7LKt7J2EIOuztOuDheuLiOuLpC5cbiAqIEBwYXJhbSBxdWVyeU5hbWUg7JqU7LKtIOy/vOumrCDsnbTrpoTsnoXri4jri6QuXG4gKiBAcGFyYW0gcXVlcnkg7JqU7LKtIOy/vOumrOyeheuLiOuLpC5cbiAqIEBwYXJhbSB2YXJpYWJsZXMg7JqU7LKt7ZWgIOuVjCDrp6TqsJzrs4DsiJjrpbwg7J6R7ISx7ZWp64uI64ukLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcmVxdWVzdDxSZXNwb25zZURhdGE+KG9wZXJhdG9yTmFtZTogc3RyaW5nLCBxdWVyeTogc3RyaW5nLCB2YXJpYWJsZXM6IHVua25vd24pOiBQcm9taXNlPHsgZGF0YTogUmVzcG9uc2VEYXRhIH0+IHtcbiAgY29uc3QgeyBwcm9wczogeyBpbml0aWFsUHJvcHM6IHsgY3NyZlRva2VuIH0sIHBhZ2VQcm9wczogeyBpbml0aWFsU3RhdGU6IHsgY29tbW9uOiB7IHVzZXIgfSB9IH0gfSB9ID0gX19ORVhUX0RBVEFfX1xuICBjb25zdCBoZWFkZXJzID0gbmV3IEhlYWRlcnMoe1xuICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgJ0NzcmYtVG9rZW4nOiBjc3JmVG9rZW4sXG4gIH0pXG4gIGlmICh1c2VyKSBoZWFkZXJzLnNldCgnWC1Ub2tlbicsIHVzZXIueFRva2VuKVxuICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaCgnaHR0cHM6Ly9wbGF5ZW50cnkub3JnL2dyYXBocWwvJyArIG9wZXJhdG9yTmFtZSwge1xuICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgIGhlYWRlcnMsXG4gICAgYm9keTogSlNPTi5zdHJpbmdpZnkoeyBxdWVyeSwgdmFyaWFibGVzIH0pLFxuICB9KVxuICByZXR1cm4gcmVzLmpzb24oKVxufVxuXG5leHBvcnQgaW50ZXJmYWNlIENvbW1lbnRMaXN0IHtcbiAgdG90YWw6IG51bWJlclxuICBsaXN0OiBSZXBseVtdXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZWxlY3RDb21tZW50cyh0YXJnZXQ6IHN0cmluZykge1xuICBjb25zdCB7IGRhdGEgfSA9IGF3YWl0IHJlcXVlc3Q8eyBjb21tZW50TGlzdDogQ29tbWVudExpc3QgfT4oJ1NFTEVDVF9DT01NRU5UUycsICdxdWVyeSBTRUxFQ1RfQ09NTUVOVFMoJHBhZ2VQYXJhbTpQYWdlUGFyYW0sJHRhcmdldDpTdHJpbmcsJHNlYXJjaEFmdGVyOkpTT04sJGxpa2VzTGVuZ3RoOkludCwkZ3JvdXBJZDpJRCl7Y29tbWVudExpc3QocGFnZVBhcmFtOiRwYWdlUGFyYW0sdGFyZ2V0OiR0YXJnZXQsc2VhcmNoQWZ0ZXI6JHNlYXJjaEFmdGVyLGxpa2VzTGVuZ3RoOiRsaWtlc0xlbmd0aCxncm91cElkOiRncm91cElkKXt0b3RhbCxzZWFyY2hBZnRlcixsaWtlc0xlbmd0aCxsaXN0e2lkLHVzZXJ7aWQsbmlja25hbWUscHJvZmlsZUltYWdle2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fXN0YXR1c3tmb2xsb3dpbmcsZm9sbG93ZXJ9ZGVzY3JpcHRpb24scm9sZSxtYXJre2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fX1jb250ZW50LGNyZWF0ZWQscmVtb3ZlZCxibGFtZWQsYmxhbWVkQnksY29tbWVudHNMZW5ndGgsbGlrZXNMZW5ndGgsaXNMaWtlLGhpZGUscGlubmVkLGltYWdle2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fXN0aWNrZXJ7aWQsbmFtZSxsYWJlbHtrbyxlbixqYSx2bn1maWxlbmFtZSxpbWFnZVR5cGUsZGltZW5zaW9ue3dpZHRoLGhlaWdodH10cmltbWVke2ZpbGVuYW1lLHdpZHRoLGhlaWdodH19fX19Jywge1xuICAgIHRhcmdldCxcbiAgICBwYWdlUGFyYW06IHtcbiAgICAgIGRpc3BsYXk6IDEwLFxuICAgICAgb3JkZXI6IDEsXG4gICAgICBzb3J0OiAnY3JlYXRlZCcsXG4gICAgfSxcbiAgfSlcbiAgcmV0dXJuIGRhdGEuY29tbWVudExpc3Rcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNyZWF0ZUNvbW1lbnQodGFyZ2V0OiBzdHJpbmcsIGNvbnRlbnQ6IHN0cmluZywgdmFyaWFibGVzPzoge1xuICBpbWFnZT86IHN0cmluZ1xuICBzdGlja2VyPzogc3RyaW5nXG4gIHN0aWNrZXJJdGVtPzogc3RyaW5nXG4gIGdyb3VwSWQ/OiBzdHJpbmdcbn0pIHtcbiAgY29uc3QgeyBkYXRhIH0gPSBhd2FpdCByZXF1ZXN0PHsgY3JlYXRlQ29tbWVudDogdW5rbm93biB9PignQ1JFQVRFX0NPTU1FTlQnLCAnbXV0YXRpb24gQ1JFQVRFX0NPTU1FTlQoJGNvbnRlbnQ6U3RyaW5nLCRpbWFnZTpTdHJpbmcsJHN0aWNrZXI6SUQsJHN0aWNrZXJJdGVtOklELCR0YXJnZXQ6U3RyaW5nLCR0YXJnZXRTdWJqZWN0OlN0cmluZywkdGFyZ2V0VHlwZTpTdHJpbmcsJGdyb3VwSWQ6SUQpe2NyZWF0ZUNvbW1lbnQoY29udGVudDokY29udGVudCxpbWFnZTokaW1hZ2Usc3RpY2tlcjokc3RpY2tlcixzdGlja2VySXRlbTokc3RpY2tlckl0ZW0sdGFyZ2V0OiR0YXJnZXQsdGFyZ2V0U3ViamVjdDokdGFyZ2V0U3ViamVjdCx0YXJnZXRUeXBlOiR0YXJnZXRUeXBlLGdyb3VwSWQ6JGdyb3VwSWQpe3dhcm5pbmcsY29tbWVudHtpZCx1c2Vye2lkLG5pY2tuYW1lLHByb2ZpbGVJbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGF0dXN7Zm9sbG93aW5nLGZvbGxvd2VyfWRlc2NyaXB0aW9uLHJvbGUsbWFya3tpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX19Y29udGVudCxjcmVhdGVkLHJlbW92ZWQsYmxhbWVkLGJsYW1lZEJ5LGNvbW1lbnRzTGVuZ3RoLGxpa2VzTGVuZ3RoLGlzTGlrZSxoaWRlLHBpbm5lZCxpbWFnZXtpZCxuYW1lLGxhYmVse2tvLGVuLGphLHZufWZpbGVuYW1lLGltYWdlVHlwZSxkaW1lbnNpb257d2lkdGgsaGVpZ2h0fXRyaW1tZWR7ZmlsZW5hbWUsd2lkdGgsaGVpZ2h0fX1zdGlja2Vye2lkLG5hbWUsbGFiZWx7a28sZW4samEsdm59ZmlsZW5hbWUsaW1hZ2VUeXBlLGRpbWVuc2lvbnt3aWR0aCxoZWlnaHR9dHJpbW1lZHtmaWxlbmFtZSx3aWR0aCxoZWlnaHR9fX19fScsIHtcbiAgICAuLi52YXJpYWJsZXMsXG4gICAgY29udGVudCxcbiAgICB0YXJnZXQsXG4gICAgdGFyZ2V0U3ViamVjdDogJ2NvbW1lbnQnLFxuICAgIHRhcmdldFR5cGU6ICdpbmRpdmlkdWFsJyxcbiAgfSlcbiAgcmV0dXJuIGRhdGEuY3JlYXRlQ29tbWVudFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlc291cmNlIHtcbiAgZmlsZW5hbWU6IHN0cmluZ1xuICBpbWFnZVR5cGU6IHN0cmluZ1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFVzZXIge1xuICBpZDogc3RyaW5nXG4gIG5pY2tuYW1lOiBzdHJpbmdcbiAgcHJvZmlsZUltYWdlOiBSZXNvdXJjZSB8IG51bGxcbiAgc3RhdHVzOiB7XG4gICAgZm9sbG93aW5nOiBudW1iZXJcbiAgICBmb2xsb3dlcjogbnVtYmVyXG4gIH1cbiAgZGVzY3JpcHRpb246IHN0cmluZ1xuICByb2xlOiAnbWVtYmVyJyB8ICdhZG1pbicgfCAnZ3VhcmQnIHwgJ3N0dWRlbnQnXG4gIG1hcms6IFJlc291cmNlIHwgbnVsbFxufVxuXG5leHBvcnQgaW50ZXJmYWNlIFJlcGx5IHtcbiAgaWQ6IHN0cmluZ1xuICB1c2VyOiBVc2VyXG4gIGNvbnRlbnQ6IHN0cmluZ1xuICBjcmVhdGVkOiBzdHJpbmdcbiAgcmVtb3ZlZDogbnVsbFxuICBibGFtZWQ6IGJvb2xlYW5cbiAgYmxhbWVkQnk6ICdjbGVhbmJvdCcgfCBudWxsXG4gIGNvbW1lbnRzTGVuZ3RoOiBudW1iZXJcbiAgbGlrZXNMZW5ndGg6IG51bWJlclxuICBpc0xpa2U6IHN0cmluZyB8IG51bGxcbiAgaGlkZTogYm9vbGVhblxuICBwaW5uZWQ6IGJvb2xlYW5cbiAgaW1hZ2U6IFJlc291cmNlIHwgbnVsbFxuICBzdGlja2VyOiBSZXNvdXJjZSB8IG51bGxcbn1cbiIsIi8vIGV4dHJhY3RlZCBieSBtaW5pLWNzcy1leHRyYWN0LXBsdWdpblxuZXhwb3J0IHt9OyIsIi8vIFRoZSBtb2R1bGUgY2FjaGVcbnZhciBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX18gPSB7fTtcblxuLy8gVGhlIHJlcXVpcmUgZnVuY3Rpb25cbmZ1bmN0aW9uIF9fd2VicGFja19yZXF1aXJlX18obW9kdWxlSWQpIHtcblx0Ly8gQ2hlY2sgaWYgbW9kdWxlIGlzIGluIGNhY2hlXG5cdHZhciBjYWNoZWRNb2R1bGUgPSBfX3dlYnBhY2tfbW9kdWxlX2NhY2hlX19bbW9kdWxlSWRdO1xuXHRpZiAoY2FjaGVkTW9kdWxlICE9PSB1bmRlZmluZWQpIHtcblx0XHRyZXR1cm4gY2FjaGVkTW9kdWxlLmV4cG9ydHM7XG5cdH1cblx0Ly8gQ3JlYXRlIGEgbmV3IG1vZHVsZSAoYW5kIHB1dCBpdCBpbnRvIHRoZSBjYWNoZSlcblx0dmFyIG1vZHVsZSA9IF9fd2VicGFja19tb2R1bGVfY2FjaGVfX1ttb2R1bGVJZF0gPSB7XG5cdFx0Ly8gbm8gbW9kdWxlLmlkIG5lZWRlZFxuXHRcdC8vIG5vIG1vZHVsZS5sb2FkZWQgbmVlZGVkXG5cdFx0ZXhwb3J0czoge31cblx0fTtcblxuXHQvLyBFeGVjdXRlIHRoZSBtb2R1bGUgZnVuY3Rpb25cblx0X193ZWJwYWNrX21vZHVsZXNfX1ttb2R1bGVJZF0obW9kdWxlLCBtb2R1bGUuZXhwb3J0cywgX193ZWJwYWNrX3JlcXVpcmVfXyk7XG5cblx0Ly8gUmV0dXJuIHRoZSBleHBvcnRzIG9mIHRoZSBtb2R1bGVcblx0cmV0dXJuIG1vZHVsZS5leHBvcnRzO1xufVxuXG4iLCIvLyBkZWZpbmUgZ2V0dGVyIGZ1bmN0aW9ucyBmb3IgaGFybW9ueSBleHBvcnRzXG5fX3dlYnBhY2tfcmVxdWlyZV9fLmQgPSAoZXhwb3J0cywgZGVmaW5pdGlvbikgPT4ge1xuXHRmb3IodmFyIGtleSBpbiBkZWZpbml0aW9uKSB7XG5cdFx0aWYoX193ZWJwYWNrX3JlcXVpcmVfXy5vKGRlZmluaXRpb24sIGtleSkgJiYgIV9fd2VicGFja19yZXF1aXJlX18ubyhleHBvcnRzLCBrZXkpKSB7XG5cdFx0XHRPYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywga2V5LCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZGVmaW5pdGlvbltrZXldIH0pO1xuXHRcdH1cblx0fVxufTsiLCJfX3dlYnBhY2tfcmVxdWlyZV9fLm8gPSAob2JqLCBwcm9wKSA9PiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKG9iaiwgcHJvcCkpIiwiLy8gZGVmaW5lIF9fZXNNb2R1bGUgb24gZXhwb3J0c1xuX193ZWJwYWNrX3JlcXVpcmVfXy5yID0gKGV4cG9ydHMpID0+IHtcblx0aWYodHlwZW9mIFN5bWJvbCAhPT0gJ3VuZGVmaW5lZCcgJiYgU3ltYm9sLnRvU3RyaW5nVGFnKSB7XG5cdFx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFN5bWJvbC50b1N0cmluZ1RhZywgeyB2YWx1ZTogJ01vZHVsZScgfSk7XG5cdH1cblx0T2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsICdfX2VzTW9kdWxlJywgeyB2YWx1ZTogdHJ1ZSB9KTtcbn07IiwiaW1wb3J0IHsgY3JlYXRlUmVwbHksIHR5cGUgQ2xhc3NOYW1lcyB9IGZyb20gJy4vcmVwbHknXG5pbXBvcnQgeyBzZWxlY3RDb21tZW50cywgY3JlYXRlQ29tbWVudCwgdHlwZSBDb21tZW50TGlzdCwgdHlwZSBSZXBseSB9IGZyb20gJy4vcmVxdWVzdCdcbmltcG9ydCAnLi9zdHlsZSdcblxuLy8g7J2066+4IOuwqeusuO2VnCBsaeulvCDsoIDsnqXtlanri4jri6QuXG5jb25zdCB2aXNpdGVkID0gbmV3IFdlYWtTZXQ8RWxlbWVudD4oKVxuXG4vLyDtirnsoJUg64yT6riA7J2YIOuMgOuMk+q4gOydhCDquLDroZ3tlbTrkaHri4jri6QuXG5jb25zdCBjb21tZW50UmVwbHlNYXAgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxDb21tZW50TGlzdD4+KClcblxuLy8gRE9N7Jy866GcIOyngeygkSDsg53shLHtlZwgdWzsnZgg64yA64yT6riA7J2EIOyggOyepe2VqeuLiOuLpC4g7J2064qUIOuMgOuMk+q4gOydmCDrjJPquIDsnYQg7KGw7ZqM7ZWY6riwIOychO2VtCDtlYTsmpTtlanri4jri6QuXG5jb25zdCBjb21tZW50TGlzdE1hcCA9IG5ldyBNYXA8RWxlbWVudCwgUHJvbWlzZTxbc3RyaW5nLCBSZXBseV1bXT4+KClcblxuaW50ZXJmYWNlIEZpYmVyQ2hpbGQge1xuICBwZW5kaW5nUHJvcHM6IHVua25vd25bXVxuICBzaWJsaW5nOiB1bmtub3duXG59XG5cbmZ1bmN0aW9uIGhpamFja0NvbW1lbnRzKHVsOiBvYmplY3QpIHtcbiAgLy8gX19yZWFjdEZpYmVyJOuhnCDsi5zsnpHtlZjripQg7YKk66W8IOywvuyKteuLiOuLpC5cbiAgY29uc3QgcmVhY3RGaWJlcktleSA9IE9iamVjdC5rZXlzKHVsKS5maW5kKHYgPT4gdi5zdGFydHNXaXRoKCdfX3JlYWN0RicpKVxuICBpZiAoIXJlYWN0RmliZXJLZXkpIHJldHVyblxuXG4gIC8vIF9fcmVhY3RGaWJlciTsnZgg6rCS7J2EIOqygOymne2VqeuLiOuLpC5cbiAgY29uc3QgcmVhY3RGaWJlciA9ICh1bCBhcyBSZWNvcmQ8dHlwZW9mIHJlYWN0RmliZXJLZXksIHVua25vd24+KVtyZWFjdEZpYmVyS2V5XVxuICBpZiAoIShcbiAgICByZWFjdEZpYmVyICYmIHR5cGVvZiByZWFjdEZpYmVyID09ICdvYmplY3QnICYmICdjaGlsZCcgaW4gcmVhY3RGaWJlciAmJlxuICAgIHJlYWN0RmliZXIuY2hpbGQgJiYgdHlwZW9mIHJlYWN0RmliZXIuY2hpbGQgPT0gJ29iamVjdCcgJiYgJ3BlbmRpbmdQcm9wcycgaW4gcmVhY3RGaWJlci5jaGlsZCAmJiAnc2libGluZycgaW4gcmVhY3RGaWJlci5jaGlsZCAmJlxuICAgIEFycmF5LmlzQXJyYXkocmVhY3RGaWJlci5jaGlsZC5wZW5kaW5nUHJvcHMpXG4gICkpIHJldHVyblxuXG4gIC8vIF9fcmVhY3RGaWJlciTrpbwg7Ya17ZW0IOuMk+q4gOydmCBpZOulvCDslYzslYTrg4Xri4jri6QuXG4gIGZ1bmN0aW9uIGdldENvbW1lbnRSZWN1cnNpdmUoY2hpbGQ6IEZpYmVyQ2hpbGQpOiAocmVhZG9ubHkgW3N0cmluZywgUmVwbHldKVtdIHtcbiAgICBjb25zdCBjb21tZW50SWRMaXN0ID0gY2hpbGQucGVuZGluZ1Byb3BzLmZpbHRlcigodjogdW5rbm93bik6IHYgaXMgeyBwcm9wczogUmVwbHkgfSA9PiAhIShcbiAgICAgIHYgJiYgdHlwZW9mIHYgPT0gJ29iamVjdCcgJiYgJ3Byb3BzJyBpbiB2ICYmXG4gICAgICB2LnByb3BzICYmIHR5cGVvZiB2LnByb3BzID09ICdvYmplY3QnICYmICdpZCcgaW4gdi5wcm9wcyAmJlxuICAgICAgdHlwZW9mIHYucHJvcHMuaWQgPT0gJ3N0cmluZydcbiAgICApKS5tYXAodiA9PiBbdi5wcm9wcy5pZCwgdi5wcm9wc10gYXMgY29uc3QpXG5cbiAgICBpZiAoXG4gICAgICBjaGlsZC5zaWJsaW5nICYmIHR5cGVvZiBjaGlsZC5zaWJsaW5nID09ICdvYmplY3QnICYmICdjaGlsZCcgaW4gY2hpbGQuc2libGluZyAmJlxuICAgICAgJ3BlbmRpbmdQcm9wcycgaW4gY2hpbGQuc2libGluZyAmJiAnc2libGluZycgaW4gY2hpbGQuc2libGluZyAmJiBBcnJheS5pc0FycmF5KGNoaWxkLnNpYmxpbmcucGVuZGluZ1Byb3BzKVxuICAgICkgcmV0dXJuIGNvbW1lbnRJZExpc3QuY29uY2F0KGdldENvbW1lbnRSZWN1cnNpdmUoe1xuICAgICAgcGVuZGluZ1Byb3BzOiBjaGlsZC5zaWJsaW5nLnBlbmRpbmdQcm9wcyxcbiAgICAgIHNpYmxpbmc6IGNoaWxkLnNpYmxpbmcuc2libGluZyxcbiAgICB9KSlcbiAgICBlbHNlIHJldHVybiBjb21tZW50SWRMaXN0XG4gIH1cblxuICBjb25zdCBjb21tZW50SWRMaXN0ID0gZ2V0Q29tbWVudFJlY3Vyc2l2ZSh7XG4gICAgcGVuZGluZ1Byb3BzOiByZWFjdEZpYmVyLmNoaWxkLnBlbmRpbmdQcm9wcyxcbiAgICBzaWJsaW5nOiByZWFjdEZpYmVyLmNoaWxkLnNpYmxpbmcsXG4gIH0pXG5cbiAgLy8g64yT6riA7J2YIGlkIOumrOyKpO2KuOulvCBbaWQsIOuMgOuMk+q4gCBQcm9taXNlXSDtmJXtg5zsnZgg7JeU7Yq466as66GcIOuwlOq+uOqzoCBjb21tZW50UmVwbHlNYXDsl5Ag7LaU6rCA7ZWp64uI64ukLlxuICBjb25zdCByZXBseUVudHJpZXMgPSBjb21tZW50SWRMaXN0Lm1hcCgoW2lkXSkgPT4gW2lkLCBjb21tZW50UmVwbHlNYXAuZ2V0KGlkKSB8fCBzZWxlY3RDb21tZW50cyhpZCldIGFzIGNvbnN0KVxuICBmb3IgKGNvbnN0IFtpZCwgcHJvbWlzZV0gb2YgcmVwbHlFbnRyaWVzKSBjb21tZW50UmVwbHlNYXAuc2V0KGlkLCBwcm9taXNlKVxuXG4gIHJldHVybiBjb21tZW50SWRMaXN0XG59XG5cbi8vIHNldEludGVydmFs7J2EIO2Gte2VtCDrjJPquIAg66as7Iqk7Yq466W8IOqwkOyLnO2VqeuLiOuLpC4gTXV0YXRpb25PYnNlcnZlcuuhnCDqsJDsp4Ag7IucLCBfX3JlYWN0RmliZXIkIOuzgOqyvSDsp4Dsl7DsnYQg6rCQ7KeA7ZWY7KeAIOuqu+2VqeuLiOuLpC5cbnNldEludGVydmFsKCgpID0+IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5lZm10ZnViMSwuZXVobXhscjEnKS5mb3JFYWNoKGFzeW5jIHVsID0+IHtcbiAgY29uc3QgY29tbWVudHMgPSBhd2FpdCBjb21tZW50TGlzdE1hcC5nZXQodWwpIHx8IGhpamFja0NvbW1lbnRzKHVsKVxuICBpZiAoIWNvbW1lbnRzKSByZXR1cm5cbiAgY29tbWVudHMuZm9yRWFjaCgodmFsdWUsIGluZGV4KSA9PiBxdWVyeVJlcGx5TGlzdCh1bCwgdmFsdWUsIGluZGV4KSlcbn0pKVxuXG5mdW5jdGlvbiBxdWVyeVJlcGx5TGlzdCh1bDogRWxlbWVudCwgW2NvbW1lbnRJZCwgcmVwbHldOiByZWFkb25seSBbc3RyaW5nLCBSZXBseV0sIGluZGV4OiBudW1iZXIpOiB2b2lkXG5mdW5jdGlvbiBxdWVyeVJlcGx5TGlzdCh1bDogRWxlbWVudCwgW2NvbW1lbnRJZCwgcmVwbHldOiByZWFkb25seSBbc3RyaW5nLCBSZXBseV0sIGluZGV4OiBudW1iZXIsIGZvcmNlVXBkYXRlOiB0cnVlKTogUHJvbWlzZTxDaGlsZE5vZGUgfCB1bmRlZmluZWQ+XG5mdW5jdGlvbiBxdWVyeVJlcGx5TGlzdCh1bDogRWxlbWVudCwgW2NvbW1lbnRJZCwgcmVwbHldOiByZWFkb25seSBbc3RyaW5nLCBSZXBseV0sIGluZGV4OiBudW1iZXIsIGZvcmNlVXBkYXRlID0gZmFsc2UpIHtcbiAgLy8gdWzsnZggaW5kZXjsl5Ag7ZW064u57ZWY64qUIGxp66W8IOywvuyKteuLiOuLpC5cbiAgY29uc3QgbGkgPSB1bC5jaGlsZHJlbltpbmRleF1cbiAgaWYgKCFsaSB8fCB2aXNpdGVkLmhhcyhsaSkpIHJldHVyblxuXG4gIC8vIOyii+yVhOyalCwg64yT6riAIOuyhO2KvCDrqqnroZ3snYQg7LC+7Iq164uI64ukLlxuICBjb25zdCBidXR0b25zID0gbGkucXVlcnlTZWxlY3RvcignLmUxNWtlOWM1MCcpXG4gIGNvbnN0IGxpa2VCdXR0b24gPSBidXR0b25zPy5maXJzdEVsZW1lbnRDaGlsZFxuICBpZiAoIWxpa2VCdXR0b24pIHJldHVyblxuXG4gIC8vIOyii+yVhOyalCDrsoTtirzsnYQg67O17KCc7ZW07IScIOuMk+q4gCDrsoTtirzsnYQg66eM65Ot64uI64ukLlxuICBjb25zdCByZXBseUJ1dHRvbiA9IGxpa2VCdXR0b24/LmNsb25lTm9kZSh0cnVlKVxuICBpZiAoIShyZXBseUJ1dHRvbiBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIHJlcGx5QnV0dG9uLmZpcnN0RWxlbWVudENoaWxkKSkgcmV0dXJuXG5cbiAgdmlzaXRlZC5hZGQobGkpXG5cbiAgLy8g66eM7JW9IOydtOuvuCDrjJPquIAg67KE7Yq87J20IOyeiOuLpOuptCDsgq3soJztlanri4jri6QuXG4gIGlmIChidXR0b25zPy5jaGlsZEVsZW1lbnRDb3VudCA+IDEpIGJ1dHRvbnMubGFzdENoaWxkPy5yZW1vdmUoKVxuXG4gIC8vIHJlcGx5QnV0dG9uIOuCtOu2gOydmCA8YSByb2xlPSdidXR0b24nIGNsYXNzPSdsaWtlJz4g7JqU7IaM7J2YIO2BtOuemOyKpOyZgCDrgrTsmqnsnYQg67OA6rK97ZWp64uI64ukLlxuICByZXBseUJ1dHRvbi5maXJzdEVsZW1lbnRDaGlsZC5jbGFzc05hbWUgPSAncmVwbHknXG4gIHJlcGx5QnV0dG9uLmZpcnN0RWxlbWVudENoaWxkLnRleHRDb250ZW50ID0gJ+uLteq4gCAwJyAvLyDri7XquIAg7Iir7J6Q64qUIOyVhOuemOydmCBQcm9taXNl7JeQIOydmO2VtCDrs4Dqsr3rkKAg7JiI7KCV7J6F64uI64ukLlxuICBidXR0b25zLmFwcGVuZENoaWxkKHJlcGx5QnV0dG9uKVxuXG4gIGxldCByZW5kZXJlZCA9IGZhbHNlXG4gIGNvbnN0IHJlcGx5TGlzdCA9IGNvbW1lbnRSZXBseU1hcC5nZXQoY29tbWVudElkKVxuICBpZiAoZm9yY2VVcGRhdGUgJiYgcmVwbHlMaXN0KSB7XG4gICAgY29tbWVudFJlcGx5TWFwLmRlbGV0ZShjb21tZW50SWQpXG4gICAgcmVwbHlMaXN0LnRoZW4ocmVwbHlMaXN0ID0+IHtcbiAgICAgIGlmICghcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQgfHwgcmVuZGVyZWQpIHJldHVyblxuICAgICAgcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQudGV4dENvbnRlbnQgPSBg64u16riAICR7cmVwbHlMaXN0LnRvdGFsfWBcbiAgICB9KVxuICB9XG5cbiAgY29uc3QgcmVwbHlQcm9taXNlID0gY29tbWVudFJlcGx5TWFwLmdldChjb21tZW50SWQpIHx8IHNlbGVjdENvbW1lbnRzKGNvbW1lbnRJZClcbiAgY29tbWVudFJlcGx5TWFwLnNldChjb21tZW50SWQsIHJlcGx5UHJvbWlzZSlcbiAgcmVwbHlQcm9taXNlLnRoZW4oYXN5bmMgcmVwbHkgPT4ge1xuICAgIGlmICghcmVwbHlCdXR0b24uZmlyc3RFbGVtZW50Q2hpbGQpIHJldHVyblxuICAgIHJlbmRlcmVkID0gdHJ1ZVxuICAgIHJlcGx5QnV0dG9uLmZpcnN0RWxlbWVudENoaWxkLnRleHRDb250ZW50ID0gYOuLteq4gCAke3JlcGx5LnRvdGFsfWBcbiAgfSlcblxuICBsZXQgY29tbWVudExpc3Q6IENoaWxkTm9kZSB8IG51bGwgPSBudWxsXG5cbiAgZnVuY3Rpb24gY2xvc2VDb21tZW50TGlzdChldmVudDogRXZlbnQpIHtcbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpXG4gICAgY29tbWVudExpc3Q/LnJlbW92ZSgpXG4gICAgY29tbWVudExpc3QgPSBudWxsXG4gIH1cblxuICAvLyBmdW5jdGlvbiDsgqzsmqkg7IucIO2YuOydtOyKpO2MheycvOuhnCDsnbjtlbQgbGnqsIAgdW5kZWZpbmVk66GcIOyduOyLneuQoCDsiJgg7J6I7Iq164uI64ukLiDqt7jrn6zrr4DroZwgY29uc3TsmYAg7ZmU7IK07ZGcIO2VqOyImOulvCDsgqzsmqntlojsirXri4jri6QuXG4gIGNvbnN0IG9wZW5Db21tZW50TGlzdCA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIXVsLnBhcmVudEVsZW1lbnQ/LnBhcmVudEVsZW1lbnQpIHJldHVyblxuICAgIGNvbW1lbnRMaXN0ID0gY3JlYXRlUmVwbHlMaXN0KHVsLnBhcmVudEVsZW1lbnQucGFyZW50RWxlbWVudCwgW2NvbW1lbnRJZCwgcmVwbHlQcm9taXNlXSwgY2xvc2VDb21tZW50TGlzdCwgYXN5bmMgKCkgPT4ge1xuICAgICAgdmlzaXRlZC5kZWxldGUobGkpXG5cbiAgICAgIGNvbnN0IGxpc3QgPSBxdWVyeVJlcGx5TGlzdCh1bCwgW2NvbW1lbnRJZCwgcmVwbHldLCBpbmRleCwgdHJ1ZSlcbiAgICAgIGNvbnN0IHByZXZDb21tZW50TGlzdCA9IGNvbW1lbnRMaXN0XG4gICAgICBjb21tZW50TGlzdCA9IGF3YWl0IGxpc3QgfHwgbnVsbFxuICAgICAgcHJldkNvbW1lbnRMaXN0Py5yZW1vdmUoKVxuICAgIH0pXG4gICAgaWYgKGZvcmNlVXBkYXRlKSBhd2FpdCByZXBseVByb21pc2VcbiAgICBpZiAoY29tbWVudExpc3QpIHJldHVybiBsaS5hcHBlbmRDaGlsZChjb21tZW50TGlzdClcbiAgfVxuXG4gIHJlcGx5QnV0dG9uLmZpcnN0RWxlbWVudENoaWxkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgZXZlbnQgPT4ge1xuICAgIGlmIChjb21tZW50TGlzdCkgY2xvc2VDb21tZW50TGlzdChldmVudClcbiAgICBlbHNlIG9wZW5Db21tZW50TGlzdCgpXG4gIH0pXG5cbiAgaWYgKGZvcmNlVXBkYXRlKSByZXR1cm4gb3BlbkNvbW1lbnRMaXN0KClcbn1cblxuZnVuY3Rpb24gY3JlYXRlUmVwbHlMaXN0KGNvbW1lbnRDb250YWluZXI6IEhUTUxFbGVtZW50LCBbY29tbWVudElkLCByZXBseUxpc3RQcm9taXNlXTogW3N0cmluZywgUHJvbWlzZTxDb21tZW50TGlzdD5dLCBjbG9zZUNvbW1lbnRMaXN0OiAoZXZlbnQ6IEV2ZW50KSA9PiB2b2lkLCByZXJlbmRlcjogKCkgPT4gdm9pZCkge1xuICBjb25zdCByZXBseUNvbnRhaW5lciA9IGNvbW1lbnRDb250YWluZXIuY2xvbmVOb2RlKHRydWUpLmxhc3RDaGlsZFxuICBpZiAoIShyZXBseUNvbnRhaW5lciBpbnN0YW5jZW9mIEhUTUxFbGVtZW50ICYmIGNvbW1lbnRDb250YWluZXIubGFzdENoaWxkIGluc3RhbmNlb2YgSFRNTEVsZW1lbnQpKSByZXR1cm4gcmVwbHlDb250YWluZXJcblxuICBjb25zdCB0ZXh0YXJlYSA9IHJlcGx5Q29udGFpbmVyLnF1ZXJ5U2VsZWN0b3IoJyNXcml0ZScpXG4gIGlmICh0ZXh0YXJlYSBpbnN0YW5jZW9mIEhUTUxUZXh0QXJlYUVsZW1lbnQpIHRleHRhcmVhLnZhbHVlID0gJydcblxuICBjb25zdCB1bCA9IHJlcGx5Q29udGFpbmVyLmZpcnN0RWxlbWVudENoaWxkXG4gIGlmICghdWwpIHJldHVybiByZXBseUNvbnRhaW5lclxuICB1bC5pbm5lckhUTUwgPSAnJ1xuXG4gIGNvbnN0IGNsYXNzTmFtZXM6IENsYXNzTmFtZXMgPSB7XG4gICAgbGk6IGNvbW1lbnRDb250YWluZXIubGFzdENoaWxkLnF1ZXJ5U2VsZWN0b3IoJ2xpJykhLmNsYXNzTmFtZSxcbiAgICBkaXY6IGNvbW1lbnRDb250YWluZXIubGFzdENoaWxkLnF1ZXJ5U2VsZWN0b3IoJ2xpPmRpdicpIS5jbGFzc05hbWUsXG4gICAgcHJvZmlsZTogY29tbWVudENvbnRhaW5lci5sYXN0Q2hpbGQucXVlcnlTZWxlY3RvcignbGk+ZGl2PmEnKSEuY2xhc3NOYW1lLFxuICAgIGluZm86IGNvbW1lbnRDb250YWluZXIubGFzdENoaWxkLnF1ZXJ5U2VsZWN0b3IoJ2xpPmRpdj5kaXYnKSEuY2xhc3NOYW1lLFxuICB9XG5cbiAgcmVwbHlMaXN0UHJvbWlzZS50aGVuKHJlcGx5TGlzdCA9PiB1bC5hcHBlbmQoLi4ucmVwbHlMaXN0Lmxpc3QubWFwKHJlcGx5ID0+IGNyZWF0ZVJlcGx5KHJlcGx5LCBjbGFzc05hbWVzKSkpKVxuICBjb21tZW50TGlzdE1hcC5zZXQodWwsIHJlcGx5TGlzdFByb21pc2UudGhlbihyZXBseUxpc3QgPT4gcmVwbHlMaXN0Lmxpc3QubWFwKHYgPT4gW3YuaWQsIHZdKSkpXG5cbiAgLy8gU2F2ZUlucHV0IO2YuO2ZmOydhCDsnITtlbQgZXZlbnQg7YG0656Y7Iqk66W8IOyCreygnO2VqeuLiOuLpC5cbiAgcmVwbHlDb250YWluZXIucXVlcnlTZWxlY3RvcignLmV2ZW50Jyk/LmNsYXNzTGlzdC5yZW1vdmUoJ2V2ZW50JylcblxuICByZXBseUNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKCcucmVwbHlfZm9sZCwuZXVobXhscjAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBjbG9zZUNvbW1lbnRMaXN0KVxuICByZXBseUNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKCcuZTEzODIxbGQyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgYXN5bmMgZXZlbnQgPT4ge1xuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KClcbiAgICBjb25zdCBpbnB1dCA9IHJlcGx5Q29udGFpbmVyLnF1ZXJ5U2VsZWN0b3IoJyNXcml0ZScpXG4gICAgaWYgKCEoaW5wdXQgaW5zdGFuY2VvZiBIVE1MVGV4dEFyZWFFbGVtZW50KSkgcmV0dXJuXG4gICAgYXdhaXQgY3JlYXRlQ29tbWVudChjb21tZW50SWQsIGlucHV0LnZhbHVlKVxuICAgIHJlcmVuZGVyKClcbiAgfSlcblxuICByZXR1cm4gcmVwbHlDb250YWluZXJcbn1cbiJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==