import {
  MarkdownPageEvent,
  type MarkdownApplication,
} from 'typedoc-plugin-markdown'

export function load(app: MarkdownApplication) {
  app.renderer.on(MarkdownPageEvent.BEGIN, (page: MarkdownPageEvent) => {
    /**
     * Add a title to the frontmatter based on the page model's name
     */
    page.frontmatter = {
      // e.g add a title
      title: page.model?.name,
      // spread the existing frontmatter
      ...page.frontmatter,
    }
  })
}
