import { createReply, type ClassNames } from './reply'
import { selectComments, createComment, type CommentList, type Reply } from './request'
import './style'

// 이미 방문한 li를 저장합니다.
const visited = new WeakSet<Element>()

// 특정 댓글의 대댓글을 기록해둡니다.
const commentReplyMap = new Map<string, Promise<CommentList>>()

// DOM으로 직접 생성한 ul의 대댓글을 저장합니다. 이는 대댓글의 댓글을 조회하기 위해 필요합니다.
const commentListMap = new Map<Element, Promise<[string, Reply][]>>()

interface FiberChild {
  pendingProps: unknown[]
  sibling: unknown
}

function hijackComments(ul: object) {
  // __reactFiber$로 시작하는 키를 찾습니다.
  const reactFiberKey = Object.keys(ul).find(v => v.startsWith('__reactF'))
  if (!reactFiberKey) return

  // __reactFiber$의 값을 검증합니다.
  const reactFiber = (ul as Record<typeof reactFiberKey, unknown>)[reactFiberKey]
  if (!(
    reactFiber && typeof reactFiber == 'object' && 'child' in reactFiber &&
    reactFiber.child && typeof reactFiber.child == 'object' && 'pendingProps' in reactFiber.child && 'sibling' in reactFiber.child &&
    Array.isArray(reactFiber.child.pendingProps)
  )) return

  // __reactFiber$를 통해 댓글의 id를 알아냅니다.
  function getCommentRecursive(child: FiberChild): (readonly [string, Reply])[] {
    const commentIdList = child.pendingProps.filter((v: unknown): v is { props: Reply } => !!(
      v && typeof v == 'object' && 'props' in v &&
      v.props && typeof v.props == 'object' && 'id' in v.props &&
      typeof v.props.id == 'string'
    )).map(v => [v.props.id, v.props] as const)

    if (
      child.sibling && typeof child.sibling == 'object' && 'child' in child.sibling &&
      'pendingProps' in child.sibling && 'sibling' in child.sibling && Array.isArray(child.sibling.pendingProps)
    ) return commentIdList.concat(getCommentRecursive({
      pendingProps: child.sibling.pendingProps,
      sibling: child.sibling.sibling,
    }))
    else return commentIdList
  }

  const commentIdList = getCommentRecursive({
    pendingProps: reactFiber.child.pendingProps,
    sibling: reactFiber.child.sibling,
  })

  // 댓글의 id 리스트를 [id, 대댓글 Promise] 형태의 엔트리로 바꾸고 commentReplyMap에 추가합니다.
  const replyEntries = commentIdList.map(([id]) => [id, commentReplyMap.get(id) || selectComments(id)] as const)
  for (const [id, promise] of replyEntries) commentReplyMap.set(id, promise)

  return commentIdList
}

// setInterval을 통해 댓글 리스트를 감시합니다. MutationObserver로 감지 시, __reactFiber$ 변경 지연을 감지하지 못합니다.
setInterval(() => document.querySelectorAll('.efmtfub1,.euhmxlr1').forEach(async ul => {
  const comments = await commentListMap.get(ul) || hijackComments(ul)
  if (!comments) return
  comments.forEach((value, index) => queryReplyList(ul, value, index))
}))

function queryReplyList(ul: Element, [commentId, reply]: readonly [string, Reply], index: number): void
function queryReplyList(ul: Element, [commentId, reply]: readonly [string, Reply], index: number, forceUpdate: true): Promise<ChildNode | undefined>
function queryReplyList(ul: Element, [commentId, reply]: readonly [string, Reply], index: number, forceUpdate = false) {
  // ul의 index에 해당하는 li를 찾습니다.
  const li = ul.children[index]
  if (!li || visited.has(li)) return

  // 좋아요, 댓글 버튼 목록을 찾습니다.
  const buttons = li.querySelector('.e15ke9c50')
  const likeButton = buttons?.firstElementChild
  if (!likeButton) return

  // 좋아요 버튼을 복제해서 댓글 버튼을 만듭니다.
  const replyButton = likeButton?.cloneNode(true)
  if (!(replyButton instanceof HTMLElement && replyButton.firstElementChild)) return

  visited.add(li)

  // 만약 이미 댓글 버튼이 있다면 삭제합니다.
  if (buttons?.childElementCount > 1) buttons.lastChild?.remove()

  // replyButton 내부의 <a role='button' class='like'> 요소의 클래스와 내용을 변경합니다.
  replyButton.firstElementChild.className = 'reply'
  replyButton.firstElementChild.textContent = '답글 0' // 답글 숫자는 아래의 Promise에 의해 변경될 예정입니다.
  buttons.appendChild(replyButton)

  let rendered = false
  const replyList = commentReplyMap.get(commentId)
  if (forceUpdate && replyList) {
    commentReplyMap.delete(commentId)
    replyList.then(replyList => {
      if (!replyButton.firstElementChild || rendered) return
      replyButton.firstElementChild.textContent = `답글 ${replyList.total}`
    })
  }

  const replyPromise = commentReplyMap.get(commentId) || selectComments(commentId)
  commentReplyMap.set(commentId, replyPromise)
  replyPromise.then(async reply => {
    if (!replyButton.firstElementChild) return
    rendered = true
    replyButton.firstElementChild.textContent = `답글 ${reply.total}`
  })

  let commentList: ChildNode | null = null

  function closeCommentList(event: Event) {
    event.preventDefault()
    commentList?.remove()
    commentList = null
  }

  // function 사용 시 호이스팅으로 인해 li가 undefined로 인식될 수 있습니다. 그러므로 const와 화살표 함수를 사용했습니다.
  const openCommentList = async () => {
    if (!ul.parentElement?.parentElement) return
    commentList = createReplyList(ul.parentElement.parentElement, [commentId, replyPromise], closeCommentList, async () => {
      visited.delete(li)

      const list = queryReplyList(ul, [commentId, reply], index, true)
      const prevCommentList = commentList
      commentList = await list || null
      prevCommentList?.remove()
    })
    if (forceUpdate) await replyPromise
    if (commentList) return li.appendChild(commentList)
  }

  replyButton.firstElementChild.addEventListener('click', event => {
    if (commentList) closeCommentList(event)
    else openCommentList()
  })

  if (forceUpdate) return openCommentList()
}

function createReplyList(commentContainer: HTMLElement, [commentId, replyListPromise]: [string, Promise<CommentList>], closeCommentList: (event: Event) => void, rerender: () => void) {
  const replyContainer = commentContainer.cloneNode(true).lastChild
  if (!(replyContainer instanceof HTMLElement && commentContainer.lastChild instanceof HTMLElement)) return replyContainer

  const textarea = replyContainer.querySelector('#Write')
  if (textarea instanceof HTMLTextAreaElement) textarea.value = ''

  const ul = replyContainer.firstElementChild
  if (!ul) return replyContainer
  ul.innerHTML = ''

  const classNames: ClassNames = {
    li: commentContainer.lastChild.querySelector('li')!.className,
    div: commentContainer.lastChild.querySelector('li>div')!.className,
    profile: commentContainer.lastChild.querySelector('li>div>a')!.className,
    info: commentContainer.lastChild.querySelector('li>div>div')!.className,
  }

  replyListPromise.then(replyList => ul.append(...replyList.list.map(reply => createReply(reply, classNames))))
  commentListMap.set(ul, replyListPromise.then(replyList => replyList.list.map(v => [v.id, v])))

  // SaveInput 호환을 위해 event 클래스를 삭제합니다.
  replyContainer.querySelector('.event')?.classList.remove('event')

  replyContainer.querySelector('.reply_fold,.euhmxlr0')?.addEventListener('click', closeCommentList)
  replyContainer.querySelector('.e13821ld2')?.addEventListener('click', async event => {
    event.preventDefault()
    const input = replyContainer.querySelector('#Write')
    if (!(input instanceof HTMLTextAreaElement)) return
    await createComment(commentId, input.value)
    rerender()
  })

  return replyContainer
}
