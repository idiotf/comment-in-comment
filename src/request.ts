declare global {
  var __NEXT_DATA__: {
    props: {
      initialProps: {
        csrfToken: string
      }
      pageProps: {
        initialState: {
          common: {
            user: {
              xToken: string
            } | null
          }
        }
      }
    }
  }
}

/**
 * 원하는 graphql 요청을 보냅니다.
 * @param queryName 요청 쿼리 이름입니다.
 * @param query 요청 쿼리입니다.
 * @param variables 요청할 때 매개변수를 작성합니다.
 */
export async function request<ResponseData>(operatorName: string, query: string, variables: unknown): Promise<{ data: ResponseData }> {
  const { props: { initialProps: { csrfToken }, pageProps: { initialState: { common: { user } } } } } = __NEXT_DATA__
  const headers = new Headers({
    'Content-Type': 'application/json',
    'Csrf-Token': csrfToken,
  })
  if (user) headers.set('X-Token', user.xToken)
  const res = await fetch('https://playentry.org/graphql/' + operatorName, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
  })
  return res.json()
}

export interface CommentList {
  total: number
  list: Reply[]
}

export async function selectComments(target: string) {
  const { data } = await request<{ commentList: CommentList }>('SELECT_COMMENTS', 'query SELECT_COMMENTS($pageParam:PageParam,$target:String,$searchAfter:JSON,$likesLength:Int,$groupId:ID){commentList(pageParam:$pageParam,target:$target,searchAfter:$searchAfter,likesLength:$likesLength,groupId:$groupId){total,searchAfter,likesLength,list{id,user{id,nickname,profileImage{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}status{following,follower}description,role,mark{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}content,created,removed,blamed,blamedBy,commentsLength,likesLength,isLike,hide,pinned,image{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}sticker{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}}}', {
    target,
    pageParam: {
      display: 10,
      order: 1,
      sort: 'created',
    },
  })
  return data.commentList
}

export async function createComment(target: string, content: string, variables?: {
  image?: string
  sticker?: string
  stickerItem?: string
  groupId?: string
}) {
  const { data } = await request<{ createComment: unknown }>('CREATE_COMMENT', 'mutation CREATE_COMMENT($content:String,$image:String,$sticker:ID,$stickerItem:ID,$target:String,$targetSubject:String,$targetType:String,$groupId:ID){createComment(content:$content,image:$image,sticker:$sticker,stickerItem:$stickerItem,target:$target,targetSubject:$targetSubject,targetType:$targetType,groupId:$groupId){warning,comment{id,user{id,nickname,profileImage{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}status{following,follower}description,role,mark{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}content,created,removed,blamed,blamedBy,commentsLength,likesLength,isLike,hide,pinned,image{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}sticker{id,name,label{ko,en,ja,vn}filename,imageType,dimension{width,height}trimmed{filename,width,height}}}}}', {
    ...variables,
    content,
    target,
    targetSubject: 'comment',
    targetType: 'individual',
  })
  return data.createComment
}

export interface Resource {
  filename: string
  imageType: string
}

export interface User {
  id: string
  nickname: string
  profileImage: Resource | null
  status: {
    following: number
    follower: number
  }
  description: string
  role: 'member' | 'admin' | 'guard' | 'student'
  mark: Resource | null
}

export interface Reply {
  id: string
  user: User
  content: string
  created: string
  removed: null
  blamed: boolean
  blamedBy: 'cleanbot' | null
  commentsLength: number
  likesLength: number
  isLike: string | null
  hide: boolean
  pinned: boolean
  image: Resource | null
  sticker: Resource | null
}
