/**
 * GA4 로더 (서버 컴포넌트). 프로덕션 + 측정 ID가 있을 때만 layout에서 렌더링.
 *
 * 운영자 본인 트래픽 제외: 운영자 기기에서 사이트 주소 뒤에 ?dk_internal=1 을 붙여 한 번 열면
 * 그 브라우저에 표시가 저장되고, 이후 모든 조회·이벤트에 traffic_type=internal 이 붙는다.
 * GA4 관리 > 데이터 필터 > '내부 트래픽' 필터를 '활성'으로 바꾸면 보고서에서 제외된다. (?dk_internal=0 으로 해제)
 * IP가 자주 바뀌는 휴대폰에서도 동작하도록 IP 규칙 대신 기기별 표시를 쓴다.
 */
export function GA4({ id }: { id: string }) {
  const init =
    `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());` +
    `var dkInt=false;try{var q=new URLSearchParams(location.search).get('dk_internal');if(q==='1')localStorage.setItem('dk_internal','1');if(q==='0')localStorage.removeItem('dk_internal');dkInt=localStorage.getItem('dk_internal')==='1';}catch(e){}` +
    `gtag('config',${JSON.stringify(id)},dkInt?{traffic_type:'internal'}:{});`;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`} />
      <script dangerouslySetInnerHTML={{ __html: init }} />
    </>
  );
}
