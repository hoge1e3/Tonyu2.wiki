
@mds=glob("*.md");
for $md (@mds) {
    $html=$md;
    $html=~s/\.md$/.html/;
    $html="html/$html";
    system "markdown \"$md\" > \"$html\" \n";
}

exit;
@htmls=glob("*.html");
for $html (@htmls) {

}
