import Nav from '../components/Nav';
import Footer from '../components/Footer';
import MobileCta from '../components/MobileCta';
import { brand, founder, contact } from '../data/company';
import './PrivacyPage.css';

const EFFECTIVE_DATE = '2026-08-05';

/**
 * A static legal page, not a section of the SPA — it needs a stable,
 * linkable URL and shouldn't share the single-page scroll flow. See
 * vite.config.js (multi-page build) and privacy.html (separate entry).
 *
 * Content must stay in sync with what the Tally form at
 * company.js -> contact.tallyFormId actually asks for. If a question
 * is added or removed there, update 제1조 here too.
 */
function PrivacyPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        본문으로 건너뛰기
      </a>

      <Nav />

      <main id="main" className="privacy">
        <div className="container privacy__inner">
          <p className="t-eyebrow">Privacy Policy</p>
          <h1 className="t-h1 privacy__title">개인정보 처리방침</h1>
          <p className="privacy__updated">시행일자 {EFFECTIVE_DATE}</p>

          <p className="privacy__lead">
            {brand.name}(이하 &ldquo;회사&rdquo;)는 상담 문의 과정에서 이용자의 개인정보를 소중히
            다룹니다. 이 방침은 회사가 어떤 정보를 수집하고, 어떤 목적으로 사용하며, 얼마나
            보관하는지를 설명합니다.
          </p>

          <ol className="privacy__toc" aria-label="목차">
            <li><a href="#collect">수집하는 개인정보 항목 및 방법</a></li>
            <li><a href="#purpose">개인정보의 수집 및 이용 목적</a></li>
            <li><a href="#retention">개인정보의 보유 및 이용기간</a></li>
            <li><a href="#outsourcing">개인정보 처리업무의 위탁</a></li>
            <li><a href="#third-party">개인정보의 제3자 제공</a></li>
            <li><a href="#rights">정보주체의 권리와 행사 방법</a></li>
            <li><a href="#security">개인정보의 안전성 확보조치</a></li>
            <li><a href="#officer">개인정보 보호책임자</a></li>
            <li><a href="#changes">개인정보처리방침의 변경</a></li>
          </ol>

          <section className="privacy__section" id="collect">
            <h2 className="t-h3">제1조 (수집하는 개인정보 항목 및 방법)</h2>
            <p>
              회사는 홈페이지의 상담 폼(Tally) 또는 카카오톡·이메일을 통해 상담을 신청하는
              이용자로부터 아래 정보를 수집합니다.
            </p>
            <ul>
              <li><strong>필수</strong> — 성함, 연락처(전화번호 또는 이메일)</li>
              <li><strong>필수</strong> — 함께 일하는 인원 규모, 반복적으로 발생하는 업무 내용</li>
              <li><strong>선택</strong> — 회사명 또는 하시는 일</li>
            </ul>
            <p>
              카카오톡 오픈채팅이나 이메일로 직접 문의하시는 경우, 대화 과정에서 이용자가 자발적으로
              제공하는 정보(대화 내용, 카카오톡 계정, 이메일 주소 등)가 수집될 수 있습니다. 이 대화는
              카카오·이메일 서비스 제공자의 플랫폼에서 이루어지며, 회사는 해당 대화 내용을 상담
              목적으로만 활용합니다.
            </p>
          </section>

          <section className="privacy__section" id="purpose">
            <h2 className="t-h3">제2조 (개인정보의 수집 및 이용 목적)</h2>
            <p>
              수집한 정보는 상담 신청자의 문의 내용을 파악하고, 상담을 진행하며, 상담 결과를
              안내하는 목적으로만 사용합니다. 이 목적을 벗어난 마케팅, 광고성 정보 발송, 제3자
              판매에는 사용하지 않습니다.
            </p>
          </section>

          <section className="privacy__section" id="retention">
            <h2 className="t-h3">제3조 (개인정보의 보유 및 이용기간)</h2>
            <p>
              상담을 위해 남겨주신 정보는 상담 종료 후 파기합니다. 다만 관계 법령에 따라 보존할
              의무가 있는 경우, 해당 법령에서 정한 기간 동안 보관합니다.
            </p>
          </section>

          <section className="privacy__section" id="outsourcing">
            <h2 className="t-h3">제4조 (개인정보 처리업무의 위탁)</h2>
            <p>
              회사는 상담 폼 접수를 위해 외부 서비스인 Tally(tally.so)를 이용합니다. 폼에 입력하신
              정보는 Tally의 서버에 전송·저장되며, 회사는 상담 목적 범위 내에서만 이를 조회합니다.
              Tally는 회사가 임의로 선택할 수 없는 자체 개인정보 처리방침과 보안 정책을 따로
              운영하고 있으며, 자세한 내용은{' '}
              <a href="https://tally.so/help/privacy-policy" target="_blank" rel="noopener noreferrer">
                Tally의 개인정보 처리방침
              </a>
              에서 확인하실 수 있습니다.
            </p>
          </section>

          <section className="privacy__section" id="third-party">
            <h2 className="t-h3">제5조 (개인정보의 제3자 제공)</h2>
            <p>
              회사는 이용자의 개인정보를 이 방침에서 고지한 범위를 초과하여 제3자에게 제공하지
              않습니다. 다만 법령에 근거가 있거나 수사기관이 적법한 절차에 따라 요구하는 경우는
              예외로 합니다.
            </p>
          </section>

          <section className="privacy__section" id="rights">
            <h2 className="t-h3">제6조 (정보주체의 권리와 행사 방법)</h2>
            <p>
              이용자는 언제든지 본인의 개인정보에 대한 열람, 정정, 삭제, 처리정지를 요청할 수
              있습니다. 아래 연락처로 문의해 주시면 지체 없이 조치합니다.
            </p>
          </section>

          <section className="privacy__section" id="security">
            <h2 className="t-h3">제7조 (개인정보의 안전성 확보조치)</h2>
            <p>
              회사는 이용자의 개인정보에 접근할 수 있는 인원을 상담 담당자로 최소화하고, 상담 종료
              후 정보를 지체 없이 파기하는 방식으로 개인정보를 보호합니다.
            </p>
          </section>

          <section className="privacy__section" id="officer">
            <h2 className="t-h3">제8조 (개인정보 보호책임자)</h2>
            <p>
              회사는 개인정보 처리에 관한 문의, 불만 처리, 피해 구제를 위해 아래와 같이 개인정보
              보호책임자를 지정하고 있습니다.
            </p>
            <ul className="privacy__contact-block">
              <li>성명 — {founder.name} ({founder.role})</li>
              <li>이메일 — <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
            </ul>
          </section>

          <section className="privacy__section" id="changes">
            <h2 className="t-h3">제9조 (개인정보처리방침의 변경)</h2>
            <p>
              법령이나 서비스 변경사항을 반영하기 위해 이 방침의 내용이 추가·삭제 및 수정될 수
              있으며, 변경 시 이 페이지를 통해 고지합니다.
            </p>
            <p className="privacy__updated">시행일자 {EFFECTIVE_DATE}</p>
          </section>
        </div>
      </main>

      <Footer />
      <MobileCta />
    </>
  );
}

export default PrivacyPage;
