import type { Reply } from './request'

export interface ClassNames {
  li: string
  div: string
  profile: string
  info: string
}

export function createReply(reply: Reply, c: ClassNames) {
  const li = document.createElement('li')
  li.className = c.li
  li.style.margin = '0 27px'

  const div = li.appendChild(document.createElement('div'))
  div.className = c.div

  const profile = div.appendChild(document.createElement('a'))
  profile.className = c.profile

  const profileSpan = profile.appendChild(document.createElement('span'))
  profileSpan.className = 'blind'
  profileSpan.textContent = '유저 썸네일'

  const info = div.appendChild(document.createElement('div'))
  info.className = c.info

  const nickname = info.appendChild(document.createElement('a'))
  const date = info.appendChild(document.createElement('em'))

  const content = div.appendChild(document.createElement('div'))
  content.className = 'css-6wq60h e1i41bku1'

  const buttons = div.appendChild(document.createElement('div'))
  buttons.className = 'css-1dcwahm e15ke9c50'

  const likeButton = buttons.appendChild(document.createElement('em')).appendChild(document.createElement('a'))
  likeButton.role = 'button'
  likeButton.className = 'like'
  likeButton.append('좋아요', ' ')

  const menuButtonContainer = div.appendChild(document.createElement('div'))
  menuButtonContainer.className = 'css-13q8c66 e12alrlo2'

  const menuButton = menuButtonContainer.appendChild(document.createElement('a'))
  menuButton.href = '/'
  menuButton.role = 'button'
  menuButton.className = 'css-9ktsbr e12alrlo1'
  menuButton.style.display = 'block'

  const menuSpan = menuButton.appendChild(document.createElement('span'))
  menuSpan.className = 'blind'
  menuSpan.textContent = '더보기'

  profile.href = nickname.href = `/profile/${reply.user.id}`
  nickname.textContent = reply.user.nickname
  profile.style.backgroundImage = reply.user.profileImage
                                ? `url("/uploads/${reply.user.profileImage.filename.substring(0, 2)}/${reply.user.profileImage.filename.substring(2, 4)}/${reply.user.profileImage.filename}.${reply.user.profileImage.imageType}"),url("/img/EmptyImage.svg")`
                                : 'url("/img/DefaultCardUserThmb.svg"),url("/img/EmptyImage.svg")'

  const created = new Date(reply.created)
  date.textContent = `${created.getFullYear() % 100}.${(created.getMonth() + 1 + '').padStart(2, '0')}.${(created.getDate() + '').padStart(2, '0')} ・ ${(created.getHours() + '').padStart(2, '0')}:${(created.getMinutes() + '').padStart(2, '0')}`

  if (reply.blamed || reply.hide) {
    const em = content.appendChild(document.createElement('em'))
    em.className = 'css-1ju08xa e1i41bku0'

    if (reply.hide) {
      em.textContent = '게시물 작성자에 의해 가려진 댓글입니다.'
    } else if (reply.blamed) {
      if (reply.blamedBy == 'cleanbot') em.textContent = '클린봇이 부적절한 표현을 감지했습니다.'
      else em.textContent = '부적절한 표현으로 인해 가려진 댓글입니다.'
    }

    buttons.remove()
  } else {
    content.textContent = reply.content
  }

  likeButton.append(reply.likesLength + '')

  return li
}
