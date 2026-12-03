import { matType, type jsx } from '../mat.js'
import {
  addChild,
  canProvideRing,
  describe,
  type RingProvider,
  ringType,
  toElement,
  type Ring,
  toBinds,
  inertRing,
} from '../ring.js'

/**
 * Properties supported by the `<Comment>` pseudo-component
 */
export interface CommentProperties {
  /**
   * A comment to attach to the DOM tree.
   */
  comment: string
}

/**
 * Attach a comment to the DOM tree
 *
 * @param props Comment properties
 * @returns Comment node
 */
export function Comment(props: CommentProperties, mat: jsx.Mat): Ring {
  const { comment } = props
  switch (mat[matType]) {
    case 'tester':
      return {
        [ringType]: 'describable',
        [describe]: () => ({
          type: 'comment',
          comment,
        }),
      }
    case 'builder': {
      const { document } = mat
      const commentNode = document.createComment(comment)
      return {
        [ringType]: 'buildable',
        [toBinds]: () => null,
        [addChild]: (container) => {
          container.appendChild(commentNode)
        },
        [toElement]: () => {
          const commentEle = document.createElement('bf-comment')
          commentEle.appendChild(commentNode)
          return commentEle
        },
      }
    }
    case 'runner':
      return {
        [ringType]: 'runnable',
        [toBinds]: () => null,
      }
    default:
      return inertRing
  }
}
;(Comment as unknown as RingProvider)[canProvideRing] = true
