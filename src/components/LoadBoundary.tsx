import { Component, type ReactNode } from 'react'
import i18n from '../i18n'

/** Mostra um aviso, em vez de tela branca, quando o arquivo de uma página não carrega. */
export class LoadBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <section className="section">
        <h1>{i18n.t('load_error.title')}</h1>
        <p className="actions lead">
          <button
            type="button"
            className="button button-green"
            onClick={() => window.location.reload()}
          >
            {i18n.t('load_error.reload')}
          </button>
        </p>
      </section>
    )
  }
}
